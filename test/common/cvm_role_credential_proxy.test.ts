import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { Agent } from "http"
import nodeFetch from "node-fetch"
import CvmRoleCredential from "common/cvm_role_credential"

vi.mock("node-fetch", () => ({
  default: vi.fn(),
}))

vi.mock("https-proxy-agent", () => ({
  default: class MockHttpsProxyAgent {
    proxy: string
    constructor(proxy: string) {
      this.proxy = proxy
    }
  },
}))

const ROLE_URL = "http://metadata.tencentyun.com/latest/meta-data/cam/security-credentials/"
const PROXY_ENV_KEYS = [
  "http_proxy",
  "HTTP_PROXY",
  "https_proxy",
  "HTTPS_PROXY",
  "all_proxy",
  "ALL_PROXY",
  "no_proxy",
  "NO_PROXY",
]

function clearProxyEnv() {
  for (const key of PROXY_ENV_KEYS) {
    delete process.env[key]
  }
}

function mockRoleNameResponse() {
  vi.mocked(nodeFetch).mockResolvedValue({
    ok: true,
    status: 200,
    text: () => Promise.resolve("test-role"),
  } as any)
}

describe("CvmRoleCredential metadata proxying", () => {
  beforeEach(() => {
    clearProxyEnv()
    vi.clearAllMocks()
    mockRoleNameResponse()
  })

  afterEach(() => {
    clearProxyEnv()
  })

  it("bypasses new proxy env vars for metadata requests", async () => {
    process.env.HTTP_PROXY = "http://upper-proxy:8080"
    process.env.ALL_PROXY = "http://all-proxy:8080"
    process.env.NO_PROXY = "*"

    const credential = new CvmRoleCredential()
    await credential["getRoleName"]()

    const mockFetch = vi.mocked(nodeFetch)
    expect(mockFetch).toHaveBeenCalledTimes(1)
    expect(mockFetch.mock.calls[0][0]).toBe(ROLE_URL)
    const options = mockFetch.mock.calls[0][1] as any
    expect(options.agent).toBeInstanceOf(Agent)
    expect(options.agent.proxy).toBeUndefined()
  })

  it("keeps legacy lowercase http_proxy for metadata requests", async () => {
    process.env.http_proxy = "http://legacy-proxy:8080"
    process.env.HTTP_PROXY = "http://upper-proxy:8080"
    process.env.ALL_PROXY = "http://all-proxy:8080"
    process.env.NO_PROXY = "metadata.tencentyun.com"

    const credential = new CvmRoleCredential()
    await credential["getRoleName"]()

    const mockFetch = vi.mocked(nodeFetch)
    expect(mockFetch).toHaveBeenCalledTimes(1)
    const options = mockFetch.mock.calls[0][1] as any
    expect(options.agent.proxy).toBe("http://legacy-proxy:8080")
  })
})
