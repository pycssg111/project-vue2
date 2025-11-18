import request from "./request";

export const getCartListService = (user_id)=>{
  return request({
    url:'/cart/list',
    method:'POST',
    data:{
      user_id
    }
  })
}

export const saveCart = (user_id,product_id)=>{
  return request({
    url:'/cart/save',
    method:'POST',
    data:{
      user_id,
      product_id
    }
  })
}

export const updateCartService = (user_id,product_id,num)=>{
  return request({
    url:'/cart/update',
    method:'POST',
    data:{
      user_id,
      product_id,
      num
    }
  })
}

export const removeCartService = (user_id,product_id)=>{
  return request({
    url:'/cart/remove',
    method:'POST',
    data:{
      user_id,
      product_id
    }
  })
}