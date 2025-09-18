import axios from "axios"

class API {
  protected _axios;

  constructor() {
    this._axios = axios.create({
      baseURL: this.getBaseURL(),
    });
    this._axios.defaults.headers.common['Access-Control-Allow-Origin'] = '*';
    this._axios.defaults.headers.common['Access-Control-Allow-Methods'] = '*';
    this._axios.defaults.headers.common['Access-Control-Allow-Credentials'] =
      true;
  }

  getBaseURL(): string {
    throw new Error('Implement this!');
  }
}

export default API;
