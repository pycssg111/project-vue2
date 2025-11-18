import request from "./request";

export const getProductDetail = (productID)=>{
  return request({
    url:'/product/detail',
    method:'POST',
    data:{
      productID
    }
  })
}

export const getProductPictures = (productID)=>{
  return request({
    url:'/product/pictures',
    method:'POST',
    data:{
      productID
    }
  })
}

export const getProductCategoryList = ()=>{
  return request({
    url:'/product/category/list',
    method:'POST'
  })
}

export const getAllProduct = (api,categoryID,currentPage,pageSize)=>{
  return request({
    url: api,
    method:'POST',
    data:{
      categoryID,
      currentPage,
      pageSize
    }
  })
}

export const searchProductService = (search,currentPage,pageSize)=>{
  return request({
    url:'/product/search',
    method:'POST',
    data:{
      search,
      currentPage,
      pageSize
    }
  })
}

export const getProductByCategoryName = (api,categoryName)=>{
  return request({
    url:api,
    method:'POST',
    data:{
      categoryName
    }
  })
}