import { readData } from "./Utils";

const getJson = (obj) => {
  return JSON.stringify(obj);
};

const getUserToken = async () => {
  const data = (await readData("user_token")) ?? null;
  return `Bearer ${data}`;
};

const getFormData = (obj) => {
  let formdata = new FormData();
  for (let key in obj) {
    formdata.append(key, obj[key]);
  }
  return formdata;
};

export async function sendPostData(url, obj) {
  let response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: getJson(obj),
  });

  //   console.log(await response.text());
  // return;
  let data = await response.json();
  if (!response.ok) {
    throw new ValidationError(data.message, data.errors);
  }
  return data;
}

export async function sendFormPostData(url, obj) {
  const token = await getUserToken();

  let response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: token,
    },
    body: getFormData(obj),
  });
  // console.log(await response.text());
  // return;
  let data = await response.json();
  if (!response.ok) {
    throw new ValidationError(data.message, data.errors);
  }
  return data;
}

export async function sendAuthPostData(url, obj) {
  const token = await getUserToken();
  let response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: getJson(obj),
  });
  let data = await response.json();
  if (!response.ok) {
    throw new ValidationError(data.message, data.errors);
  }
  return data;
}
export async function sendGetRequest(url, params = {}) {
  if (Object.keys(params).length != 0) {
    let queryString = new URLSearchParams(params);
    url += "?" + queryString.toString();
  }
  let response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  let data = await response.json();
  if (!response.ok) {
    throw new ValidationError(data.message, data.errors);
  }
  return data;
}

export async function sendAuthGetRequest(url, params = {}) {
  const token = await getUserToken();
  // console.log('.........token.......',token);
  if (Object.keys(params).length != 0) {
    let queryString = new URLSearchParams(params);
    url += "?" + queryString.toString();
  }
  let response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
  });
  // console.log('............notification....',url);
  // return
  let data = await response.json();
  if (!response.ok) {
    throw new ValidationError(data.message, data.errors);
  }
  return data;
}
export class ValidationError extends Error {
  constructor(message, errors = {}) {
    super(message);
    this.name = "ValidationError";
    this.errors = errors;
  }
}
