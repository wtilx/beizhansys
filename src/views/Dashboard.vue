<template>
  <div class="page-container">
    <div class="page-header">
      <h2>数据概览</h2>
      <p>欢迎回来，{{ authStore.user?.name }}</p>
    </div>
    
    <div class="stats-grid">
      <div class="stat-card" style="border-left: 4px solid #409EFF;">
        <div class="stat-info">
          <h3>{{ insightsStore.insights.length }}</h3>
          <p>北展洞察</p>
        </div>
        <div class="stat-icon" style="color: #409EFF;">
          <el-icon><Document /></el-icon>
        </div>
      </div>
      
      <div class="stat-card" style="border-left: 4px solid #67C23A;">
        <div class="stat-info">
          <h3>{{ teamStore.members.length }}</h3>
          <p>律师团队</p>
        </div>
        <div class="stat-icon" style="color: #67C23A;">
          <el-icon><User /></el-icon>
        </div>
      </div>
      
      <div class="stat-card" style="border-left: 4px solid #E6A23C;">
        <div class="stat-info">
          <h3>{{ casesStore.cases.length }}</h3>
          <p>成功案例</p>
        </div>
        <div class="stat-icon" style="color: #E6A23C;">
          <el-icon><Briefcase /></el-icon>
        </div>
      </div>
      
      <div class="stat-card" style="border-left: 4px solid #F56C6C;">
        <div class="stat-info">
          <h3>{{ totalViews }}</h3>
          <p>总浏览量</p>
        </div>
        <div class="stat-icon" style="color: #F56C6C;">
          <el-icon><View /></el-icon>
        </div>
      </div>
    </div>
    
    <el-row :gutter="20">
      <el-col :span="12">
        <div class="card-container">
          <h3 style="margin-bottom: 20px;">最新洞察</h3>
          <el-table :data="recentInsights" style="width: 100%">
            <el-table-column prop="title" label="标题" />
            <el-table-column prop="date" label="日期" width="120" />
            <el-table-column prop="views" label="浏览量" width="100" />
          </el-table>
        </div>
      </el-col>
      
      <el-col :span="12">
        <div class="card-container">
          <h3 style="margin-bottom: 20px;">快捷操作</h3>
          <div style="display: grid; gap: 15px;">
            <el-button type="primary" @click="router.push('/insights')">
              <el-icon><Plus /></el-icon>
              添加洞察
            </el-button>
            <el-button type="success" @click="router.push('/team')">
              <el-icon><Plus /></el-icon>
              添加团队成员
            </el-button>
            <el-button type="warning" @click="router.push('/cases')">
              <el-icon><Plus /></el-icon>
              添加成功案例
            </el-button>
            <el-button type="info" @click="router.push('/news')">
              <el-icon><Plus /></el-icon>
              添加资讯
            </el-button>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useInsightsStore } from '../stores/insights'
import { useTeamStore } from '../stores/team'
import { useCasesStore } from '../stores/cases'
import { Document, User, Briefcase, View, Plus } from '@element-plus/icons-vue'

const router = useRouter()
const authStore = useAuthStore()
const insightsStore = useInsightsStore()
const teamStore = useTeamStore()
const casesStore = useCasesStore()

const totalViews = computed(() => {
  return insightsStore.insights.reduce((sum, item) => sum + item.views, 0)
})

const recentInsights = computed(() => {
  return insightsStore.insights.slice(0, 5)
})
</script>
