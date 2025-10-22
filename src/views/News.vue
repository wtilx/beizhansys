<template>
  <div class="page-container">
    <div class="page-header">
      <h2>资讯管理</h2>
      <p>管理滚动资讯条内容</p>
    </div>
    
    <div class="card-container">
      <div class="toolbar">
        <span></span>
        <el-button type="primary" @click="showDialog()">
          <el-icon><Plus /></el-icon>
          添加资讯
        </el-button>
      </div>
      
      <el-table :data="newsList" style="width: 100%">
        <el-table-column prop="content" label="资讯内容" min-width="300" />
        <el-table-column prop="icon" label="图标" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'">
              {{ row.status === 'active' ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="showDialog(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <el-dialog 
      v-model="dialogVisible" 
      :title="editingItem ? '编辑资讯' : '添加资讯'"
      width="600px"
    >
      <el-form :model="form" label-width="100px">
        <el-form-item label="资讯内容">
          <el-input v-model="form.content" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="图标">
          <el-input v-model="form.icon" placeholder="例如: newspaper" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status">
            <el-option label="启用" value="active" />
            <el-option label="禁用" value="inactive" />
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <div class="form-actions">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSave">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const newsList = ref([
  {
    id: 1,
    content: '北展资讯：本所成功代理某知名企业知识产权纠纷案，获赔金额超五千万元',
    icon: 'newspaper',
    status: 'active'
  },
  {
    id: 2,
    content: '成功案例：北展律师团队协助完成价值数十亿元跨境并购项目',
    icon: 'award',
    status: 'active'
  },
  {
    id: 3,
    content: '北展洞察：最新《公司法》修订对企业合规经营的影响分析',
    icon: 'gavel',
    status: 'active'
  }
])

const dialogVisible = ref(false)
const editingItem = ref(null)

const form = ref({
  content: '',
  icon: '',
  status: 'active'
})

const showDialog = (item = null) => {
  editingItem.value = item
  if (item) {
    form.value = { ...item }
  } else {
    form.value = {
      content: '',
      icon: 'newspaper',
      status: 'active'
    }
  }
  dialogVisible.value = true
}

const handleSave = () => {
  if (!form.value.content) {
    ElMessage.warning('请填写资讯内容')
    return
  }
  
  if (editingItem.value) {
    const index = newsList.value.findIndex(item => item.id === editingItem.value.id)
    if (index !== -1) {
      newsList.value[index] = { ...form.value }
    }
    ElMessage.success('更新成功')
  } else {
    newsList.value.push({
      ...form.value,
      id: Date.now()
    })
    ElMessage.success('添加成功')
  }
  
  dialogVisible.value = false
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除这条资讯吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = newsList.value.findIndex(item => item.id === id)
    if (index !== -1) {
      newsList.value.splice(index, 1)
    }
    ElMessage.success('删除成功')
  })
}
</script>
