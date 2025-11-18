import request from "./request";

export const getCarouselList = ()=>{
  return request({
    url:'/carousel/list',
    method:'POST'
  })
}