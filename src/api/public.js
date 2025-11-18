import request from "./request";

export const getPublicDocs = ()=>{
  return request({
    url:'/public/docs/README.md',
    method:'GET'
  })
}