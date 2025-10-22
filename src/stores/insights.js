import { defineStore } from "pinia"
import { ref } from "vue"

export const useInsightsStore = defineStore("insights", () => {
  const insights = ref([
    {
      id: 1,
      title: "《公司法》修订对企业合规经营的影响分析",
      content: "最新《公司法》修订对企业治理结构、股东权益保护等方面带来重要变化...",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
      date: "2023-10-15",
      views: 1256,
      status: "published",
    },
    {
      id: 2,
      title: "企业知识产权保护策略与实务操作",
      content: "在知识经济时代，知识产权已成为企业核心竞争力的重要组成部分...",
      image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb",
      date: "2023-09-28",
      views: 892,
      status: "published",
    },
    {
      id: 3,
      title: "商事争议解决中的证据收集与保全策略",
      content: "证据是诉讼的基石。本文将结合典型案例，探讨商事争议解决过程中...",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
      date: "2023-09-10",
      views: 734,
      status: "published",
    },
  ])

  function addInsight(insight) {
    const newInsight = {
      ...insight,
      id: Date.now(),
      views: 0,
      date: new Date().toISOString().split("T")[0],
    }
    insights.value.unshift(newInsight)
  }

  function updateInsight(id, data) {
    const index = insights.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      insights.value[index] = { ...insights.value[index], ...data }
    }
  }

  function deleteInsight(id) {
    const index = insights.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      insights.value.splice(index, 1)
    }
  }

  return {
    insights,
    addInsight,
    updateInsight,
    deleteInsight,
  }
})
