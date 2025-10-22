<template>
  <div class="page-container">
    <div class="page-header">
      <h2>求职申请</h2>
      <p>管理求职申请信息</p>
    </div>
    
    <div class="card-container">
      <el-table :data="applications" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="email" label="邮箱" width="200" />
        <el-table-column prop="phone" label="电话" width="150" />
        <el-table-column prop="position" label="申请职位" width="150" />
        <el-table-column prop="date" label="申请日期" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="viewDetail(row)">查看</el-button>
            <el-button size="small" type="success" @click="updateStatus(row.id, 'approved')">通过</el-button>
            <el-button size="small" type="danger" @click="updateStatus(row.id, 'rejected')">拒绝</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <el-dialog v-model="detailVisible" title="申请详情" width="600px">
      <el-descriptions :column="1" border v-if="currentApplication">
        <el-descriptions-item label="姓名">{{ currentApplication.name }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentApplication.email }}</el-descriptions-item>
        <el-descriptions-item label="电话">{{ currentApplication.phone }}</el-descriptions-item>
        <el-descriptions-item label="申请职位">{{ currentApplication.position }}</el-descriptions-item>
        <el-descriptions-item label="申请日期">{{ currentApplication.date }}</el-descriptions-item>
        <el-descriptions-item label="个人简介">{{ currentApplication.message }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const applications = ref([
  {
    id: 1,
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    position: '律师助理',
    message: '我是一名法学专业毕业生，对商事法律服务充满热情...',
    date: '2023-10-20',
    status: 'pending'
  },
  {
    id: 2,
    name: '李四',
    email: 'lisi@example.com',
    phone: '13900139000',
    position: '高级律师',
    message: '拥有8年执业经验，专注于知识产权领域...',
    date: '2023-10-18',
    status: 'approved'
  }
])

const detailVisible = ref(false)
const currentApplication = ref(null)

const getStatusType = (status) => {
  const types = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger'
  }
  return types[status] || 'info'
}

const getStatusText = (status) => {
  const texts = {
    pending: '待处理',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return texts[status] || '未知'
}

const viewDetail = (application) => {
  currentApplication.value = application
  detailVisible.value = true
}

const updateStatus = (id, status) => {
  const index = applications.value.findIndex(item => item.id === id)
  if (index !== -1) {
    applications.value[index].status = status
    ElMessage.success('状态更新成功')
  }
}
</script>
