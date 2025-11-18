import request from "./request";

export const saveOrderService = (user_id,products)=>{
  return request({
    url:'/order/save',
    method:'POST',
    data:{
      user_id,
      products
    }
  })
}

export const getOrderList = (user_id,currentPage,pageSize)=>{
  return request({
    url:'/order/list',
    method:'POST',
    data:{
      user_id,
      currentPage,
      pageSize
    }
  })
}