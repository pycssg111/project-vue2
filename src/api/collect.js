import request from "./request";

export const removeCollectService = (user_id,product_id)=>{
  return request({
    url:'/collect/remove',
    method:'POST',
    data:{
      user_id,
      product_id
    }
  })
}

export const getCollectListService = (user_id)=>{
  return request({
    url:'/collect/list',
    method:'POST',
    data:{
      user_id
    }
  })
}

export const saveCollect = (user_id,product_id)=>{
  return request({
    url:'/collect/save',
    method:'POST',
    data:{
      user_id,
      product_id
    }
  })
}