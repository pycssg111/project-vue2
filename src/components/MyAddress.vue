<template>
  <div id="addressadd">
    <el-dialog title="添加地址" width="400px" center :visible.sync="isAdd">
      <el-form
        :model="address"
        status-icon
        ref="ruleForm"
        class="demo-ruleForm"
      >
        <el-form-item prop="linkman">
          <el-input
            prefix-icon="el-icon-user-solid"
            placeholder="请输入联系人!"
            v-model="iAddress.linkman"
          ></el-input>
        </el-form-item>
        <el-form-item prop="phone">
          <el-input
            prefix-icon="el-icon-view"
            type="text"
            placeholder="请输入练习电话"
            v-model="iAddress.phone"
          ></el-input>
        </el-form-item>
        <el-form-item prop="address">
          <el-input
            prefix-icon="el-icon-view"
            type="text"
            placeholder="请再输入详细地址!"
            v-model="iAddress.address"
          ></el-input>
        </el-form-item>
      
        <el-form-item>
          <el-button size="medium" type="primary" @click="save()" style="width:100%;">保存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import { saveAddressService } from '../api/user';
import { Message } from 'element-ui';
export default{
  name:'address',
  props:['address'],
  data(){
    return {
      isAdd: false, // 控制注册组件是否显示
      iAddress: {
        linkname: "",
        phone: "",
        address: ""
      }
    }
  },
  methods: {
    async save() {
      // 通过element自定义表单校验规则，校验用户输入的用户信息
      const res = await saveAddressService(this.address)
      // “001”代表注册成功，其他的均为失败
      if (res.data.code === "001") {
        // 隐藏注册组件
        this.isAdd = false;
        // 弹出通知框提示注册成功信息
        Message.success(res.data.msg);
      } else {
        // 弹出通知框提示注册失败信息
        Message.error(res.data.msg);
      }
    }
  },
  watch: {
    // 监听父组件传过来的register变量，设置this.isRegister的值
    isAdd: function(val) {
      if (val) {
        this.isAdd = val;
      }
    }
  },
}
</script>
<style>
</style>