<template>
  <div id="myLogin">
    <el-dialog title="登录" width="300px" center :visible.sync="isLogin">
      <el-form :model="LoginUser" :rules="rules" status-icon ref="ruleForm" class="demo-ruleForm">
        <el-form-item prop="name">
          <el-input prefix-icon="el-icon-user-solid" placeholder="请输入账号" v-model="LoginUser.name"></el-input>
        </el-form-item>
        <el-form-item prop="pass">
          <el-input prefix-icon="el-icon-view" type="password" placeholder="请输入密码" v-model="LoginUser.pass"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button size="medium" type="primary" @click="Login" style="width:100%;">登录</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import { mapActions } from "vuex";
import { login } from "../api/user";
import { Message } from "element-ui"; 
import { mapGetters,mapMutations } from "vuex";

export default {
  name: "MyLogin",
  data() {
    // 用户名的校验方法
    let validateName = (rule, value, callback) => {
      if (!value) {
        return callback(new Error("请输入用户名"));
      }
      // 用户名以字母开头,长度在5-16之间,允许字母数字下划线
      const userNameRule = /^[a-zA-Z][a-zA-Z0-9_]{4,15}$/;
      if (userNameRule.test(value)) {
        return callback();
      } else {
        return callback(new Error("用户名必须以字母开头，长度在6-17位之间"));
      }
    };
    // 密码的校验方法
    let validatePass = (rule, value, callback) => {
      if (value === "") {
        return callback(new Error("请输入密码"));
      }
      // 密码以字母开头,长度在6-18之间,允许字母数字和下划线
      const passwordRule = /^[a-zA-Z0-9_]\w{5,17}$/;
      if (passwordRule.test(value)) {
        return callback();
      } else {
        return callback(
          new Error("请输入正确格式的密码，长度在6-18位之间")
        );
      }
    };
    return {
      LoginUser: {
        name: this.loginName,
        pass: ""
      },
      // 用户信息校验规则,validator(校验方法),trigger(触发方式),blur为在组件 Input 失去焦点时触发
      rules: {
        name: [{ validator: validateName, trigger: "blur" }],
        pass: [{ validator: validatePass, trigger: "blur" }]
      }
    };
  },
  computed: {
    ...mapGetters(["getLoginName"]),
    // 获取vuex中的showLogin，控制登录组件是否显示
    isLogin: {
      get() {
        return this.$store.getters.getShowLogin;
      },
      set(val) {
        this.$refs["ruleForm"].resetFields();
        this.setShowLogin(val);
      }
    },
    loginName(){
      return this.getLoginName
    }
  },
  methods: {
    ...mapActions(["setUser", "setShowLogin"]),
    ...mapMutations(["setLoginName"]),
    getAndSetLoginName(){
      this.LoginUser.name = this.loginName
      this.setLoginName('')
    },
    Login() {
      console.log(this.LoginUser.name,this.LoginUser.pass)
      // 通过element自定义表单校验规则，校验用户输入的用户信息
      this.$refs.ruleForm.validate (valid =>{
        //如果通过校验开始登录
        if (valid) {
          const method = async ()=>{
            console.log(login())
            const res = await login(this.LoginUser.name,this.LoginUser.pass)
            console.log(res)
            // “001”代表登录成功，其他的均为失败
            if (res.data.code === "001") {
              // 隐藏登录组件
              this.isLogin = false;
              // 登录信息存到本地
              let user = JSON.stringify(res.data.data);
              localStorage.setItem("user", user);
              // 登录信息存到vuex
              this.setUser(res.data.data);
              // 弹出通知框 提示登录成功信息
              Message.success(res.data.msg);
            } else {
              // 清空输入框的校验状态
              this.$refs["ruleForm"].resetFields();
              // 弹出通知框提示登录失败信息
              Message.error(res.data.msg)
            }
          }
          method()
        } else {
          return false;
        }
      });
    }
  }
};
</script>
<style></style>