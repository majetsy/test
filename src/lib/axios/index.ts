import axios, { AxiosRequestConfig } from "axios";
import { CONFIG } from "../common";
import { TOKEN } from "../common";

async function call(config: AxiosRequestConfig) {
  try {
    const response = await axios.request({
      baseURL: CONFIG.URL.ENTRY_POINT,
      ...config,
      headers: { Authorization: "Bearer " + TOKEN.getTokenMP() },
      withCredentials: true,
    });
    return response;
  } catch (e) {
    console.log(e);
    throw e;
  }
}

export { call };
