import { defineStore } from "pinia"
import { ref } from "vue"

export const useCasesStore = defineStore("cases", () => {
  const cases = ref([
    {
      id: 1,
      title: "某科技公司知识产权纠纷案",
      description: "为客户成功维权，获赔金额超五千万元，创下同类案件赔偿金额新高。",
      category: "知识产权",
      amount: "5000万元",
      date: "2023-08-15",
      status: "published",
    },
    {
      id: 2,
      title: "大型房地产企业并购项目",
      description: "协助客户完成价值数十亿元的跨境并购交易，实现业务战略布局。",
      category: "公司并购",
      amount: "数十亿元",
      date: "2023-07-20",
      status: "published",
    },
    {
      id: 3,
      title: "知名企业商业秘密保护案",
      description: "成功阻止核心技术泄露，为客户挽回潜在经济损失上亿元。",
      category: "商业秘密",
      amount: "上亿元",
      date: "2023-06-10",
      status: "published",
    },
  ])

  function addCase(caseItem) {
    const newCase = {
      ...caseItem,
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
    }
    cases.value.unshift(newCase)
  }

  function updateCase(id, data) {
    const index = cases.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      cases.value[index] = { ...cases.value[index], ...data }
    }
  }

  function deleteCase(id) {
    const index = cases.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      cases.value.splice(index, 1)
    }
  }

  return {
    cases,
    addCase,
    updateCase,
    deleteCase,
  }
})
