import Configs from "../configs/Configs";
import {sendAuthGetRequest, sendAuthPostData, sendFormPostData} from "../utils/RequestHelper"

const getFormData = (obj) => {
	let formdata = new FormData();
	for (let key in obj) {
		formdata.append(key, obj[key]);
	}
	return formdata;
};

export const getFareService = async (param) => {
	let requestOptions = {
		method: "POST",
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},	
		body: JSON.stringify(param),
	};

	let url = Configs.socketEndpoint + `fare`;
	
	let response = await fetch(url, requestOptions);
	return await response.json();
};

export const findDriverService = async (param) => {
	let requestOptions = {
		method: "POST",
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},	
		body: JSON.stringify(param),
	};
	let url = Configs.socketEndpoint + 'find-drivers';
	console.log(url);
	let response = await fetch(url, requestOptions);
	return true
	// return await response.json();
};

export const retriveAccount = async (id) => {
	let url = Configs.BASE_URL + `get_accounts?id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const fetchAccount = async (phoneNumber) => {
	let url = Configs.BASE_URL + `fetch_accounts?mobile=${phoneNumber}`;
	let response = await fetch(url);
	return await response.json();
};

export const fetchUsers = async (id) => {
	let url = Configs.BASE_URL + `fetch_users?company_id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const transactionDetails = async (id) => {
	let url = Configs.BASE_URL + `transaction_details?user_id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const userDetails = async (id) => {
	let url = Configs.BASE_URL + `user_details?user_id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const totalGet = async (id) => {
	let url = Configs.BASE_URL + `total_get?company_id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const totalGive = async (id) => {
	let url = Configs.BASE_URL + `total_give?company_id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const getVehiclesList = async (state,city) => {
	let url = Configs.BASE_URL + `/api/v1/master/service-types`;
	console.log(url,"========url======");
	return sendAuthGetRequest(url);
};

export const getCancelReasonList = async () => {
	let url = Configs.BASE_URL + "/api/reason/cancel/user";
	console.log(url,"========url======");
	return sendAuthGetRequest(url);
};

export const updateCityOfUser = async (obj) => {
	console.log(obj,"-------------obj----------------");
	let url = Configs.BASE_URL + "/api/driver/update/data";
	console.log(url,"---------------updateCityOfUser----------");
	return sendFormPostData(url,obj);
};

export const getTrasactions = async (id) => {
	let url = Configs.BASE_URL + `get_transactions?company_id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const fetchPartyDeatils = async (id) => {
	let url = Configs.BASE_URL + `fetch_party_deatils?user_id=${id}`;
	let response = await fetch(url);
	return await response.json();
};

export const CustomerLogin = async (requestObj) => {

	let url = Configs.BASE_URL + "/api/login";

	let requestOptions = {
		method: "POST",
		body: getFormData(requestObj),
	};
	console.log(url);
	let response = await fetch(url, requestOptions);
	// console.log('----------------- login ', await response.text());
	return await response.json();
}

export const userCreate = async (requestObj) => {

	let url = Configs.BASE_URL + "/api/registercustomer";

	let requestOptions = {
		method: "POST",
		body: getFormData(requestObj),
	};

	let response = await fetch(url, requestOptions);
	return await response.json();
}

export const refreshToken = async (requestObj) => {

	let url = Configs.BASE_URL + "/api/refreshtoken";

	let requestOptions = {
		method: "POST",
		body: getFormData(requestObj),
	};

	let response = await fetch(url, requestOptions);
	return await response.json();
}

export const ProfileUpdate = async (requestObj, token) => {

	var myHeaders = new Headers();
	myHeaders.append('Authorization', `Bearer ${token}`)

	let url = Configs.BASE_URL + "/api/customer/update/profile";

	let requestOptions = {
		method: "POST",
		headers: myHeaders,
		body: getFormData(requestObj),
		redirect: "follow"
	};

	let response = await fetch(url, requestOptions);
	return await response.json();
}

export const ProfilePictureUpdate = async (requestObj, token) => {

	var myHeaders = new Headers();
	myHeaders.append('Authorization', `Bearer ${token}`)

	let url = Configs.BASE_URL + "/api/customer/update/profile-image";

	let requestOptions = {
		method: "POST",
		headers: myHeaders,
		body: getFormData(requestObj),
		redirect: "follow"
	};

	let response = await fetch(url, requestOptions);
	// console.log('response profile update--------->', await response.text());
	// return;
	return await response.json();
}


export const addPurchase = async (requestObj) => {

	let url = Configs.BASE_URL + "add_purchase";

	let requestOptions = {
		method: "POST",
		body: getFormData(requestObj),
	};

	let response = await fetch(url, requestOptions);
	// console.log('response login-->', await response.text());
	// return;
	return await response.json();
}

export const CustomerFaq = async (token) => {

	var myHeaders = new Headers();
	myHeaders.append('Authorization', `Bearer ${token}`)

	let url = Configs.BASE_URL + "/api/customer/faq";

	let requestOptions = {
		method: "GET",
		headers: myHeaders,
	};

	let response = await fetch(url, requestOptions);
	//  console.log('response login-->', await response.text());
	//  return;
	return await response.json();
}

export const CustomerComplain = async (token) => {

	var myHeaders = new Headers();
	myHeaders.append('Authorization', `Bearer ${token}`)

	let url = Configs.BASE_URL + "/api/customer/list/complains";

	let requestOptions = {
		method: "GET",
		headers: myHeaders,
	};

	let response = await fetch(url, requestOptions);
	// console.log('response login-->', await response.text());
	// return;
	return await response.json();
}

export const CustomerTermsCondition = async () => {

	let url = Configs.BASE_URL + "/api/page/page_terms";

	let requestOptions = {
		method: "GET",
	};

	let response = await fetch(url, requestOptions);
	// console.log('response login-->', await response.text());
	// return;
	return await response.json();
}

export const CustomerAboutUs = async () => {

	let url = Configs.BASE_URL + "/api/page/page_about";

	let requestOptions = {
		method: "GET",
	};

	let response = await fetch(url, requestOptions);
	// console.log('response login-->', await response.text());
	// return;
	return await response.json();
}

export const AddCustomerComplain = async (requestObj, token) => {

	var myHeaders = new Headers();
	myHeaders.append('Authorization', `Bearer ${token}`)

	let url = Configs.BASE_URL + "/api/customer/add/customercomplainsreason";
	let requestOptions = {
		method: "POST",
		headers: myHeaders,
		body: getFormData(requestObj)
	};

	let response = await fetch(url, requestOptions);
	//   console.log('response login-->', await response.text());
	//   return;
	return await response.json();
}

