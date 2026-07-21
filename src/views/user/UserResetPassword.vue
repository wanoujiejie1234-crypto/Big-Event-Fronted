<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { userPasswordUpdateService } from '@/api/user.js'

// 密码表单数据模型
const passwordModel = ref({
    old_pwd: '',
    new_pwd: '',
    re_pwd: ''
})

// 表单校验规则
const rules = {
    old_pwd: [
        { required: true, message: '请输入原密码', trigger: 'blur' }
    ],
    new_pwd: [
        { required: true, message: '请输入新密码', trigger: 'blur' },
        {
            pattern: /^\S{5,16}$/,
            message: '密码必须是5-16位的非空字符串',
            trigger: 'blur'
        }
    ],
    re_pwd: [
        { required: true, message: '请再次输入新密码', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value !== passwordModel.value.new_pwd) {
                    callback(new Error('两次输入的新密码不一致'))
                } else {
                    callback()
                }
            },
            trigger: 'blur'
        }
    ]
}

// 获取表单引用（用于手动校验）
const formRef = ref(null)

// 提交重置密码
const updatePassword = async () => {
    // 手动触发表单校验
    const valid = await formRef.value.validate()
    if (!valid) return

    let result = await userPasswordUpdateService(passwordModel.value)
    ElMessage.success(result.msg ? result.msg : '密码修改成功')

    // 清空表单
    passwordModel.value = {
        old_pwd: '',
        new_pwd: '',
        re_pwd: ''
    }
}
</script>

<template>
    <el-card class="page-container">
        <template #header>
            <div class="header">
                <span>重置密码</span>
            </div>
        </template>
        <el-row>
            <el-col :span="12">
                <el-form 
                    ref="formRef"
                    :model="passwordModel" 
                    :rules="rules" 
                    label-width="100px" 
                    size="large"
                >
                    <el-form-item label="原密码" prop="old_pwd">
                        <el-input 
                            v-model="passwordModel.old_pwd" 
                            type="password"
                            show-password
                            placeholder="请输入原密码"
                        ></el-input>
                    </el-form-item>
                    <el-form-item label="新密码" prop="new_pwd">
                        <el-input 
                            v-model="passwordModel.new_pwd" 
                            type="password"
                            show-password
                            placeholder="请输入新密码"
                        ></el-input>
                    </el-form-item>
                    <el-form-item label="确认密码" prop="re_pwd">
                        <el-input 
                            v-model="passwordModel.re_pwd" 
                            type="password"
                            show-password
                            placeholder="请再次输入新密码"
                        ></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="updatePassword">提交修改</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
    </el-card>
</template>

<style lang="scss" scoped>
.page-container {
    min-height: 100%;
    box-sizing: border-box;

    .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
}
</style>