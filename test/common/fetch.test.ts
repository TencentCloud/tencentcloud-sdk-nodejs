import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import nodeFetch from "node-fetch"
import fetch from "common/http/fetch"

vi.mock("node-fetch", () => ({
  default: vi.fn().mockResolvedValue({}),
}))

vi.mock("https-proxy-agent", () => ({
  default: class MockHttpsProxyAgent {
    proxy: string
    constructor(proxy: string) {
      this.proxy = proxy
    }
  },
}))

const PROXY_ENV_KEYS = [
  "http_proxy",
  "HTTP_PROXY",
  "https_proxy",
  "HTTPS_PROXY",
  "all_proxy",
  "ALL_PROXY",
  "no_proxy",
  "NO_PROXY",
  "REQUEST_METHOD",
]

function clearProxyEnv() {
  for (const key of PROXY_ENV_KEYS) {
    delete process.env[key]
  }
}

async function requestProxy(
  url: string,
  options: { proxy?: string; agent?: any } = {},
  env: Record<string, string> = {}
) {
  clearProxyEnv()
  for (const [key, value] of Object.entries(env)) {
    process.env[key] = value
  }
  const mockFetch = vi.mocked(nodeFetch)
  mockFetch.mockClear()
  await fetch(url, options)
  const call = mockFetch.mock.calls[0]
  const passedAgent = (call[1] as any).agent
  return passedAgent ? passedAgent.proxy : null
}

describe("fetch proxy resolution", () => {
  beforeEach(() => {
    clearProxyEnv()
  })

  afterEach(() => {
    clearProxyEnv()
  })

  describe("NO_PROXY bypass", () => {
    const cases: Array<[string, string]> = [
      ["cvm.tencentcloudapi.com", "cvm.tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com", ".tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com", "tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com", "localhost, .tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com", "localhost,.tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com", "*"],
      ["cvm.internal.tencentyun.com", ".tencentyun.com"],
      ["cvm.tencentcloudapi.com:8443", "cvm.tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com:8443", "cvm.tencentcloudapi.com:8443"],
      ["cvm.tencentcloudapi.com", "CVM.TENCENTCLOUDAPI.COM"],
      ["CVM.TencentCloudAPI.com", "cvm.tencentcloudapi.com"],
      ["192.0.2.5", "192.0.2.5"],
      ["192.0.2.5", "192.0.2.0/24"],
      ["10.1.2.3", "10.0.0.0/8"],
      ["192.0.2.5", "127.0.0.1,192.0.2.5"],
      ["192.0.2.5:8443", "192.0.2.5"],
      ["localhost", "localhost"],
    ]

    for (const isHttp of [false, true]) {
      for (const noProxyName of ["no_proxy", "NO_PROXY"]) {
        for (const [host, noProxy] of cases) {
          it(`bypasses ${
            isHttp ? "http" : "https"
          } ${host} with ${noProxyName}=${noProxy}`, async () => {
            const scheme = isHttp ? "http" : "https"
            const env = {
              [isHttp ? "HTTP_PROXY" : "HTTPS_PROXY"]: "http://proxy.example:8080",
              [noProxyName]: noProxy,
            }
            expect(await requestProxy(`${scheme}://${host}/`, {}, env)).toBeNull()
          })
        }
      }
    }
  })

  describe("environment proxy selection", () => {
    const cases: Array<[string, string | null]> = [
      ["cvm.tencentcloudapi.com", null],
      ["cvm.tencentcloudapi.com", ""],
      ["cvm.tencentcloudapi.com", "localhost"],
      ["cvm.tencentcloudapi.com", "not-cvm.tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com", "cvm.tencentcloudapi.com.other.example"],
      ["tencentcloudapi.com", "cvm.tencentcloudapi.com"],
      ["cvm.tencentcloudapi.com", "cvm.tencentcloud"],
      ["192.0.2.5", "10.0.0.0/8"],
      ["192.0.2.5", "192.0.2.6"],
      ["192.0.2.5", "192.0.2"],
    ]

    for (const isHttp of [false, true]) {
      for (const [host, noProxy] of cases) {
        it(`uses env proxy for ${
          isHttp ? "http" : "https"
        } ${host} with NO_PROXY=${noProxy}`, async () => {
          const scheme = isHttp ? "http" : "https"
          const proxy = "http://proxy.example:8080"
          const env: Record<string, string> = {
            [isHttp ? "HTTP_PROXY" : "HTTPS_PROXY"]: proxy,
          }
          if (noProxy !== null) {
            env.NO_PROXY = noProxy
          }
          expect(await requestProxy(`${scheme}://${host}/`, {}, env)).toBe(proxy)
        })
      }
    }

    for (const isHttp of [false, true]) {
      for (const [noProxy, bypass] of [
        [".tencentcloudapi.com", true],
        ["localhost", false],
      ] as Array<[string, boolean]>) {
        it(`handles URL host with port and NO_PROXY=${noProxy}`, async () => {
          const scheme = isHttp ? "http" : "https"
          const url = `${scheme}://cvm.tencentcloudapi.com:8443/`
          const proxy = "http://proxy.example:8080"
          const env = {
            [isHttp ? "HTTP_PROXY" : "HTTPS_PROXY"]: proxy,
            NO_PROXY: noProxy,
          }
          expect(await requestProxy(url, {}, env)).toBe(bypass ? null : proxy)
        })
      }
    }

    for (const isHttp of [false, true]) {
      for (const allProxyName of ["all_proxy", "ALL_PROXY"]) {
        it(`uses ${allProxyName} when scheme proxy is missing`, async () => {
          const proxy = "http://all.example:8080"
          const scheme = isHttp ? "http" : "https"
          expect(
            await requestProxy(
              `${scheme}://cvm.tencentcloudapi.com/`,
              {},
              { [allProxyName]: proxy }
            )
          ).toBe(proxy)
        })
      }
    }

    for (const isHttp of [false, true]) {
      it("prefers scheme proxy over ALL_PROXY", async () => {
        const proxy = "http://scheme.example:8080"
        const scheme = isHttp ? "http" : "https"
        const env = {
          ALL_PROXY: "http://all.example:8080",
          [isHttp ? "HTTP_PROXY" : "HTTPS_PROXY"]: proxy,
        }
        expect(await requestProxy(`${scheme}://cvm.tencentcloudapi.com/`, {}, env)).toBe(proxy)
      })

      it("lets NO_PROXY bypass ALL_PROXY", async () => {
        const scheme = isHttp ? "http" : "https"
        const env = { ALL_PROXY: "http://all.example:8080", NO_PROXY: ".tencentcloudapi.com" }
        expect(await requestProxy(`${scheme}://cvm.tencentcloudapi.com/`, {}, env)).toBeNull()
      })
    }

    it("ignores uppercase HTTP_PROXY in CGI environment", async () => {
      const env = {
        REQUEST_METHOD: "GET",
        HTTP_PROXY: "http://attacker.example:8080",
      }
      expect(await requestProxy("http://cvm.tencentcloudapi.com/", {}, env)).toBeNull()
    })

    for (const [lowercase, uppercase, expected] of [
      [".tencentcloudapi.com", "localhost", null],
      ["localhost", ".tencentcloudapi.com", "http://proxy.example:8080"],
    ] as Array<[string, string, string | null]>) {
      it("lets lowercase no_proxy take precedence", async () => {
        const env = {
          HTTPS_PROXY: "http://proxy.example:8080",
          no_proxy: lowercase,
          NO_PROXY: uppercase,
        }
        expect(await requestProxy("https://cvm.tencentcloudapi.com/", {}, env)).toBe(expected)
      })
    }

    it("matches NO_PROXY entry port only when target port matches", async () => {
      const proxy = "http://proxy.example:8080"
      const env = {
        HTTPS_PROXY: proxy,
        NO_PROXY: "cvm.tencentcloudapi.com:8443",
      }
      expect(await requestProxy("https://cvm.tencentcloudapi.com:8443/", {}, env)).toBeNull()
      expect(await requestProxy("https://cvm.tencentcloudapi.com/", {}, env)).toBe(proxy)
      expect(await requestProxy("https://cvm.tencentcloudapi.com:9090/", {}, env)).toBe(proxy)
    })

    it("uses default scheme ports when matching NO_PROXY entries with ports", async () => {
      const proxy = "http://proxy.example:8080"
      expect(
        await requestProxy(
          "https://cvm.tencentcloudapi.com/",
          {},
          { HTTPS_PROXY: proxy, NO_PROXY: "cvm.tencentcloudapi.com:443" }
        )
      ).toBeNull()
      expect(
        await requestProxy(
          "http://cvm.tencentcloudapi.com/",
          {},
          { HTTP_PROXY: proxy, NO_PROXY: "cvm.tencentcloudapi.com:80" }
        )
      ).toBeNull()
    })

    it("supports lowercase scheme proxy variables", async () => {
      const proxy = "http://proxy.example:8080"
      expect(await requestProxy("http://cvm.tencentcloudapi.com/", {}, { http_proxy: proxy })).toBe(
        proxy
      )
      expect(
        await requestProxy("https://cvm.tencentcloudapi.com/", {}, { https_proxy: proxy })
      ).toBe(proxy)
    })

    it("falls back to lowercase http_proxy for https requests", async () => {
      const proxy = "http://proxy.example:8080"
      expect(
        await requestProxy("https://cvm.tencentcloudapi.com/", {}, { http_proxy: proxy })
      ).toBe(proxy)
    })

    it("prefers all_proxy over the legacy http_proxy fallback for https", async () => {
      const proxy = "http://all.example:8080"
      const env = {
        all_proxy: proxy,
        http_proxy: "http://legacy.example:8080",
      }
      expect(await requestProxy("https://cvm.tencentcloudapi.com/", {}, env)).toBe(proxy)
    })

    it("does not proxy https requests when lowercase http_proxy is empty", async () => {
      const env = {
        http_proxy: "",
        HTTP_PROXY: "http://proxy.example:8080",
      }
      expect(await requestProxy("https://cvm.tencentcloudapi.com/", {}, env)).toBeNull()
    })

    it("treats an empty lowercase http_proxy as explicitly disabling the proxy", async () => {
      const env = {
        http_proxy: "",
        HTTP_PROXY: "http://proxy.example:8080",
      }
      expect(await requestProxy("http://cvm.tencentcloudapi.com/", {}, env)).toBeNull()
    })

    it("treats an empty lowercase https_proxy as explicitly disabling the proxy", async () => {
      const env = {
        https_proxy: "",
        HTTPS_PROXY: "http://proxy.example:8080",
      }
      expect(await requestProxy("https://cvm.tencentcloudapi.com/", {}, env)).toBeNull()
    })

    it("disables all fallback proxies when lowercase https_proxy is empty", async () => {
      expect(
        await requestProxy(
          "https://cvm.tencentcloudapi.com/",
          {},
          {
            https_proxy: "",
            http_proxy: "http://legacy.example:8080",
          }
        )
      ).toBeNull()
      expect(
        await requestProxy(
          "https://cvm.tencentcloudapi.com/",
          {},
          {
            https_proxy: "",
            ALL_PROXY: "http://all.example:8080",
          }
        )
      ).toBeNull()
    })

    it("disables all fallback proxies when lowercase http_proxy is empty", async () => {
      const env = {
        http_proxy: "",
        ALL_PROXY: "http://all.example:8080",
      }
      expect(await requestProxy("http://cvm.tencentcloudapi.com/", {}, env)).toBeNull()
    })

    it("skips unsupported environment proxy protocols", async () => {
      expect(
        await requestProxy(
          "https://cvm.tencentcloudapi.com/",
          {},
          { ALL_PROXY: "socks5://127.0.0.1:7891" }
        )
      ).toBeNull()
      expect(
        await requestProxy(
          "https://cvm.tencentcloudapi.com/",
          {},
          { HTTPS_PROXY: "socks5://127.0.0.1:7891" }
        )
      ).toBeNull()
      expect(
        await requestProxy("http://cvm.tencentcloudapi.com/", {}, { HTTP_PROXY: "127.0.0.1:8080" })
      ).toBeNull()
    })

    it("skips unsupported scheme proxy and falls back to next valid candidate", async () => {
      expect(
        await requestProxy(
          "https://cvm.tencentcloudapi.com/",
          {},
          {
            HTTPS_PROXY: "socks5://127.0.0.1:7891",
            ALL_PROXY: "http://all.example:8080",
          }
        )
      ).toBe("http://all.example:8080")
      expect(
        await requestProxy(
          "https://cvm.tencentcloudapi.com/",
          {},
          {
            ALL_PROXY: "socks5://127.0.0.1:7891",
            http_proxy: "http://legacy.example:8080",
          }
        )
      ).toBe("http://legacy.example:8080")
    })

    it("treats an empty lowercase no_proxy as explicitly disabling NO_PROXY", async () => {
      const proxy = "http://proxy.example:8080"
      const env = {
        HTTPS_PROXY: proxy,
        no_proxy: "",
        NO_PROXY: "*",
      }
      expect(await requestProxy("https://cvm.tencentcloudapi.com/", {}, env)).toBe(proxy)
    })

    it("treats an empty lowercase all_proxy as unset and keeps legacy http_proxy fallback", async () => {
      const proxy = "http://legacy.example:8080"
      const env = {
        all_proxy: "",
        http_proxy: proxy,
      }
      expect(await requestProxy("https://cvm.tencentcloudapi.com/", {}, env)).toBe(proxy)
    })

    it("allows lowercase http_proxy in CGI environment", async () => {
      const proxy = "http://proxy.example:8080"
      const env = {
        REQUEST_METHOD: "GET",
        http_proxy: proxy,
        HTTP_PROXY: "http://attacker.example:8080",
      }
      expect(await requestProxy("http://cvm.tencentcloudapi.com/", {}, env)).toBe(proxy)
    })
  })

  describe("explicit proxy", () => {
    const envs: Array<Record<string, string>> = [
      {},
      {
        HTTPS_PROXY: "http://environment.example:8080",
        HTTP_PROXY: "http://environment.example:8080",
      },
      { ALL_PROXY: "http://all.example:8080" },
      { HTTPS_PROXY: "http://environment.example:8080", NO_PROXY: "*" },
      { HTTPS_PROXY: "http://environment.example:8080", NO_PROXY: ".tencentcloudapi.com" },
      { HTTP_PROXY: "http://environment.example:8080", NO_PROXY: "cvm.tencentcloudapi.com" },
      { HTTPS_PROXY: "http://environment.example:8080", NO_PROXY: "localhost" },
    ]

    for (const isHttp of [false, true]) {
      for (const env of envs) {
        it(`explicit proxy takes precedence over env ${JSON.stringify(env)}`, async () => {
          const proxy = "http://explicit.example:8080"
          const scheme = isHttp ? "http" : "https"
          expect(await requestProxy(`${scheme}://cvm.tencentcloudapi.com/`, { proxy }, env)).toBe(
            proxy
          )
        })
      }

      for (const explicit of [undefined, ""]) {
        it(`empty explicit proxy (${String(explicit)}) falls back to env`, async () => {
          const proxy = "http://environment.example:8080"
          const scheme = isHttp ? "http" : "https"
          const env = { [isHttp ? "HTTP_PROXY" : "HTTPS_PROXY"]: proxy }
          expect(
            await requestProxy(`${scheme}://cvm.tencentcloudapi.com/`, { proxy: explicit }, env)
          ).toBe(proxy)
        })
      }
    }

    it("keeps explicit agent as the highest priority", async () => {
      const proxy = "http://proxy.example:8080"
      const agent = { custom: true }
      const env = { HTTPS_PROXY: "http://environment.example:8080", NO_PROXY: "*" }
      expect(
        await requestProxy("https://cvm.tencentcloudapi.com/", { proxy, agent }, env)
      ).toBeUndefined()
      const mockFetch = vi.mocked(nodeFetch)
      expect((mockFetch.mock.calls[0][1] as any).agent).toBe(agent)
    })
  })
})
