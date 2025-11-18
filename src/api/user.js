import request from "./request"

export const login = (userName,password)=>{
  return request({
    url:'/user/login',
    method:'POST',
    data:{
      userName,
      password
    }
  })
}

export const saveAddressService = (user_id,add)=>{
  return request({
    url:'/user/address/save',
    method:'POST',
    data:{
      user_id,
      add
    }
  })
}

export const checkUserService = (userName)=>{
  return request({
    url:'/user/check',
    method:'POST',
    data:{
      userName
    }
  })
}

export const registerUserService = (userName,password,userPhonenumber)=>{
  return request({
    url:'/user/register',
    method:'POST',
    data:{
      userName,
      password,
      userPhonenumber
    }
  })
}

export const getAddressList = (user_id)=>{
  return request({
    url:'/user/address/list',
    method:'POST',
    data:{
      user_id
    }
  })
}

export const removeAddressService = (id)=>{
  return request({
    url:'/user/address/remove',
    method:'POST',
    data:{
      id
    }
  })
}