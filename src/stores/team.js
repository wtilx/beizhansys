import { defineStore } from "pinia"
import { ref } from "vue"

export const useTeamStore = defineStore("team", () => {
  const members = ref([
    {
      id: 1,
      name: "张律师",
      position: "合伙人",
      specialty: "商事争议解决",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a",
      phone: "028-85870360",
      email: "zhang@beizhanlaw.com",
      bio: "资深商事争议解决专家，拥有15年执业经验",
      status: "active",
    },
    {
      id: 2,
      name: "李律师",
      position: "合伙人",
      specialty: "知识产权",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
      phone: "028-85870360",
      email: "li@beizhanlaw.com",
      bio: "知识产权领域专家，成功代理多起重大知识产权案件",
      status: "active",
    },
    {
      id: 3,
      name: "王律师",
      position: "高级律师",
      specialty: "公司商事",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
      phone: "028-85870360",
      email: "wang@beizhanlaw.com",
      bio: "专注于公司商事法律服务，擅长并购重组",
      status: "active",
    },
  ])

  function addMember(member) {
    const newMember = {
      ...member,
      id: Date.now(),
    }
    members.value.push(newMember)
  }

  function updateMember(id, data) {
    const index = members.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      members.value[index] = { ...members.value[index], ...data }
    }
  }

  function deleteMember(id) {
    const index = members.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      members.value.splice(index, 1)
    }
  }

  return {
    members,
    addMember,
    updateMember,
    deleteMember,
  }
})
