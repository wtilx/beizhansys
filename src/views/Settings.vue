<template>
  <div class="page-container">
    <div class="page-header">
      <h2>系统设置</h2>
      <p>管理系统配置信息</p>
    </div>
    
    <div class="card-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基本信息" name="basic">
          <el-form :model="settings" label-width="120px" style="max-width: 600px;">
            <el-form-item label="律所名称">
              <el-input v-model="settings.name" />
            </el-form-item>
            <el-form-item label="联系电话">
              <el-input v-model="settings.phone" />
            </el-form-item>
            <el-form-item label="手机号码1">
              <el-input v-model="settings.mobile1" />
            </el-form-item>
            <el-form-item label="手机号码2">
              <el-input v-model="settings.mobile2" />
            </el-form-item>
            <el-form-item label="邮箱地址">
              <el-input v-model="settings.email" />
            </el-form-item>
            <el-form-item label="办公地址">
              <el-input v-model="settings.address" />
            </el-form-item>
            <el-form-item label="工作时间">
              <el-input v-model="settings.workingHours" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveSettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        
        <el-tab-pane label="关于我们" name="about">
          <el-form :model="settings" label-width="120px" style="max-width: 800px;">
            <el-form-item label="律所简介">
              <el-input v-model="settings.description" type="textarea" :rows="6" />
            </el-form-item>
            <el-form-item label="核心价值观">
              <el-input v-model="settings.values" type="textarea" :rows="4" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveSettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        
        <el-tab-pane label="SEO设置" name="seo">
          <el-form :model="settings" label-width="120px" style="max-width: 800px;">
            <el-form-item label="网站标题">
              <el-input v-model="settings.seoTitle" />
            </el-form-item>
            <el-form-item label="网站描述">
              <el-input v-model="settings.seoDescription" type="textarea" :rows="3" />
            </el-form-item>
            <el-form-item label="关键词">
              <el-input v-model="settings.seoKeywords" placeholder="用逗号分隔" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveSettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('basic')

const settings = ref({
  name: '北展律师事务所',
  phone: '028-85870360',
  mobile1: '17761261659',
  mobile2: '18180626315',
  email: 'contact@beizhanlaw.com',
  address: '上海市浦东新区陆家嘴金融中心',
  workingHours: '周一至周五 9:00-18:00',
  description: '北展律师事务所是一家专注于商事法律服务的综合性律师事务所，以模拟法庭实战经验为基础，为客户提供高质量、高效率的法律解决方案。',
  values: '客户至上、专业为本、诚信守正、追求卓越',
  seoTitle: '北展律师事务所 - 实战淬炼，致胜之道 | 专业商事法律服务',
  seoDescription: '北展律师事务所提供专业商事法律服务，源自模拟法庭实战经验。专业处理知识产权、公司并购、商事争议解决等法律事务。',
  seoKeywords: '律师事务所,商事法律,知识产权,公司并购,争议解决,法律咨询'
})

const saveSettings = () => {
  ElMessage.success('设置保存成功')
}
</script>
