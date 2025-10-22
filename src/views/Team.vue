<template>
  <div class="page-container">
    <div class="page-header">
      <h2>律师团队</h2>
      <p>管理律师团队成员</p>
    </div>
    
    <div class="card-container">
      <div class="toolbar">
        <el-input 
          v-model="searchText" 
          placeholder="搜索姓名..." 
          style="width: 300px"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" @click="showDialog()">
          <el-icon><Plus /></el-icon>
          添加成员
        </el-button>
      </div>
      
      <el-table :data="filteredMembers" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="position" label="职位" width="120" />
        <el-table-column prop="specialty" label="专业领域" width="150" />
        <el-table-column prop="phone" label="电话" width="150" />
        <el-table-column prop="email" label="邮箱" min-width="180" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'">
              {{ row.status === 'active' ? '在职' : '离职' }}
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
      :title="editingItem ? '编辑成员' : '添加成员'"
      width="600px"
    >
      <el-form :model="form" label-width="100px">
        <el-form-item label="姓名">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="职位">
          <el-input v-model="form.position" />
        </el-form-item>
        <el-form-item label="专业领域">
          <el-input v-model="form.specialty" />
        </el-form-item>
        <el-form-item label="电话">
          <el-input v-model="form.phone" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="头像URL">
          <el-input v-model="form.image" />
        </el-form-item>
        <el-form-item label="简介">
          <el-input v-model="form.bio" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status">
            <el-option label="在职" value="active" />
            <el-option label="离职" value="inactive" />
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
import { useTeamStore } from '../stores/team'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'

const teamStore = useTeamStore()

const searchText = ref('')
const dialogVisible = ref(false)
const editingItem = ref(null)

const form = ref({
  name: '',
  position: '',
  specialty: '',
  phone: '',
  email: '',
  image: '',
  bio: '',
  status: 'active'
})

const filteredMembers = computed(() => {
  if (!searchText.value) return teamStore.members
  return teamStore.members.filter(item => 
    item.name.toLowerCase().includes(searchText.value.toLowerCase())
  )
})

const showDialog = (item = null) => {
  editingItem.value = item
  if (item) {
    form.value = { ...item }
  } else {
    form.value = {
      name: '',
      position: '',
      specialty: '',
      phone: '',
      email: '',
      image: '',
      bio: '',
      status: 'active'
    }
  }
  dialogVisible.value = true
}

const handleSave = () => {
  if (!form.value.name || !form.value.position) {
    ElMessage.warning('请填写完整信息')
    return
  }
  
  if (editingItem.value) {
    teamStore.updateMember(editingItem.value.id, form.value)
    ElMessage.success('更新成功')
  } else {
    teamStore.addMember(form.value)
    ElMessage.success('添加成功')
  }
  
  dialogVisible.value = false
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除这位成员吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    teamStore.deleteMember(id)
    ElMessage.success('删除成功')
  })
}
</script>
