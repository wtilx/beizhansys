<template>
  <div class="page-container">
    <div class="page-header">
      <h2>成功案例</h2>
      <p>管理成功案例</p>
    </div>
    
    <div class="card-container">
      <div class="toolbar">
        <el-input 
          v-model="searchText" 
          placeholder="搜索案例..." 
          style="width: 300px"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" @click="showDialog()">
          <el-icon><Plus /></el-icon>
          添加案例
        </el-button>
      </div>
      
      <el-table :data="filteredCases" style="width: 100%">
        <el-table-column prop="title" label="案例标题" min-width="200" />
        <el-table-column prop="category" label="类别" width="120" />
        <el-table-column prop="amount" label="涉案金额" width="120" />
        <el-table-column prop="date" label="日期" width="120" />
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
      :title="editingItem ? '编辑案例' : '添加案例'"
      width="600px"
    >
      <el-form :model="form" label-width="100px">
        <el-form-item label="案例标题">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="案例描述">
          <el-input v-model="form.description" type="textarea" :rows="4" />
        </el-form-item>
        <el-form-item label="类别">
          <el-input v-model="form.category" />
        </el-form-item>
        <el-form-item label="涉案金额">
          <el-input v-model="form.amount" />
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
import { useCasesStore } from '../stores/cases'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'

const casesStore = useCasesStore()

const searchText = ref('')
const dialogVisible = ref(false)
const editingItem = ref(null)

const form = ref({
  title: '',
  description: '',
  category: '',
  amount: '',
  status: 'published'
})

const filteredCases = computed(() => {
  if (!searchText.value) return casesStore.cases
  return casesStore.cases.filter(item => 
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
      description: '',
      category: '',
      amount: '',
      status: 'published'
    }
  }
  dialogVisible.value = true
}

const handleSave = () => {
  if (!form.value.title || !form.value.description) {
    ElMessage.warning('请填写完整信息')
    return
  }
  
  if (editingItem.value) {
    casesStore.updateCase(editingItem.value.id, form.value)
    ElMessage.success('更新成功')
  } else {
    casesStore.addCase(form.value)
    ElMessage.success('添加成功')
  }
  
  dialogVisible.value = false
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除这个案例吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    casesStore.deleteCase(id)
    ElMessage.success('删除成功')
  })
}
</script>
