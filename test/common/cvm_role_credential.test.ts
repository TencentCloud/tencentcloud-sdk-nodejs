import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { Agent } from "http"
import fetch from "common/http/fetch"
import CvmRoleCredential from "common/cvm_role_credential"

vi.mock("common/http/fetch", () => ({
  default: vi.fn(),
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

describe("CvmRoleCredential", () => {
  let mockFetch: ReturnType<typeof vi.fn>
  const mockRoleName = "test-role"
  const mockCredential = {
    TmpSecretId: "test-id",
    TmpSecretKey: "test-key",
    ExpiredTime: 1671330188,
    Expiration: "2022-12-18T00:00:00Z",
    Token: "test-token",
    Code: "Success",
  }

  beforeEach(() => {
    clearProxyEnv()
    mockFetch = vi.mocked(fetch)
    vi.clearAllMocks()
  })

  afterEach(() => {
    clearProxyEnv()
  })

  it("should get role name successfully", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve(mockRoleName),
    })

    const credential = new CvmRoleCredential()
    const roleName = await credential["getRoleName"]()
    expect(roleName).toBe(mockRoleName)
    expect(fetch).toHaveBeenCalledWith(ROLE_URL, { agent: expect.any(Agent) })
  })

  it("should keep legacy lowercase http_proxy for metadata request", async () => {
    process.env.http_proxy = "http://legacy-proxy:8080"
    process.env.HTTP_PROXY = "http://upper-proxy:8080"
    process.env.ALL_PROXY = "http://all-proxy:8080"
    process.env.NO_PROXY = "metadata.tencentyun.com"
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve(mockRoleName),
    })

    const credential = new CvmRoleCredential()
    await credential["getRoleName"]()
    expect(fetch).toHaveBeenCalledWith(ROLE_URL, { proxy: "http://legacy-proxy:8080" })
  })

  it("should ignore non-legacy proxy env vars for metadata request", async () => {
    process.env.HTTP_PROXY = "http://upper-proxy:8080"
    process.env.ALL_PROXY = "http://all-proxy:8080"
    process.env.NO_PROXY = "*"
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve(mockRoleName),
    })

    const credential = new CvmRoleCredential()
    await credential["getRoleName"]()
    expect(fetch).toHaveBeenCalledWith(ROLE_URL, { agent: expect.any(Agent) })
  })

  it("should throw error when fetching role name fails", async () => {
    mockFetch.mockResolvedValue({
      ok: false,
    })

    const credential = new CvmRoleCredential()
    await expect(credential["getRoleName"]()).rejects.toThrow(
      "Get cvm role name failed, Please confirm whether the role is bound"
    )
  })

  it("should get role credential successfully", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockCredential),
    })

    const credential = new CvmRoleCredential()
    const result = await credential["getRoleCredential"]("test-role")
    expect(result).toEqual(mockCredential)
    expect(fetch).toHaveBeenCalledWith(`${ROLE_URL}${mockRoleName}`, {
      agent: expect.any(Agent),
    })
  })

  it("should throw error when fetching role credential fails", async () => {
    mockFetch.mockResolvedValue({
      ok: false,
    })

    const credential = new CvmRoleCredential()
    await expect(credential["getRoleCredential"]("test-role")).rejects.toThrow(
      "Get credential from metadata server by role name test-role failed, http code: undefined"
    )
  })

  it("should handle credential expiration", async () => {
    const expirationCredential = {
      ...mockCredential,
      ExpiredTime: Date.now() / 1000 - 60,
    }
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        text: () => Promise.resolve(mockRoleName),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(expirationCredential),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            ...mockCredential,
            ExpiredTime: Date.now() / 1000 + 60,
          }),
      })

    const credential = new CvmRoleCredential()
    const result = await credential.getCredential()
    expect(result).toEqual({
      secretId: mockCredential.TmpSecretId,
      secretKey: mockCredential.TmpSecretKey,
      token: mockCredential.Token,
    })
    expect(mockFetch).toHaveBeenCalledTimes(3)
  })
})
