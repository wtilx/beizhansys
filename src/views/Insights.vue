<template>
  <div class="page-container">
    <div class="page-header">
      <h2>北展洞察</h2>
      <p>管理法律洞察文章</p>
    </div>
    
    <div class="card-container">
      <div class="toolbar">
        <el-input 
          v-model="searchText" 
          placeholder="搜索标题..." 
          style="width: 300px"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" @click="showDialog()">
          <el-icon><Plus /></el-icon>
          添加洞察
        </el-button>
      </div>
      
      <el-table :data="filteredInsights" style="width: 100%">
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="date" label="发布日期" width="120" />
        <el-table-column prop="views" label="浏览量" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'published' ? 'success' : 'info'">
              {{ row.status === 'published' ? '已发布' : '草稿' }}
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
      :title="editingItem ? '编辑洞察' : '添加洞察'"
      width="600px"
    >
      <el-form :model="form" label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="form.content" type="textarea" :rows="4" />
        </el-form-item>
        <el-form-item label="图片URL">
          <el-input v-model="form.image" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status">
            <el-option label="已发布" value="published" />
            <el-option label="草稿" value="draft" />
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
import { ref, computed } from 'vue'
import { useInsightsStore } from '../stores/insights'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'

const insightsStore = useInsightsStore()

const searchText = ref('')
const dialogVisible = ref(false)
const editingItem = ref(null)

const form = ref({
  title: '',
  content: '',
  image: '',
  status: 'published'
})

const filteredInsights = computed(() => {
  if (!searchText.value) return insightsStore.insights
  return insightsStore.insights.filter(item => 
    item.title.toLowerCase().includes(searchText.value.toLowerCase())
  )
})

const showDialog = (item = null) => {
  editingItem.value = item
  if (item) {
    form.value = { ...item }
  } else {
    form.value = {
      title: '',
      content: '',
      image: '',
      status: 'published'
    }
  }
  dialogVisible.value = true
}

const handleSave = () => {
  if (!form.value.title || !form.value.content) {
    ElMessage.warning('请填写完整信息')
    return
  }
  
  if (editingItem.value) {
    insightsStore.updateInsight(editingItem.value.id, form.value)
    ElMessage.success('更新成功')
  } else {
    insightsStore.addInsight(form.value)
    ElMessage.success('添加成功')
  }
  
  dialogVisible.value = false
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除这条洞察吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    insightsStore.deleteInsight(id)
    ElMessage.success('删除成功')
  })
}
</script>
