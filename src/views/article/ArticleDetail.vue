<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'
import { ArticleDetailService } from '@/api/article.js'

const route = useRoute()
const router = useRouter()

// ---------- 响应式数据 ----------
const article = ref({
    id: '',
    title: '',
    content: '',
    coverImg: '',
    state: '',
    categoryId: '',
    createTime: '',
    updateTime: ''
})

const loading = ref(false)

// ---------- 请求文章详情 ----------
const fetchArticleDetail = async () => {
    const id = Number(route.query.id)
    if (!id) {
        ElMessage.error('文章ID无效，即将返回列表页')
        router.push('/article/manage')
        return
    }
    loading.value = true
    try {
        // ArticleDetailService 返回的是 { code, msg, data }
        // 响应拦截器已解包，调用方直接拿到 data（即文章对象）
        const result = await ArticleDetailService(id)
        article.value = result.data
    } catch (error) {
        ElMessage.error(error.msg || '获取文章详情失败')
        router.push('/article/manage')
    } finally {
        loading.value = false
    }
}

// ---------- 返回列表 ----------
const goBack = () => {
    router.push('/article/manage')
}

// ---------- 生命周期 ----------
onMounted(() => {
    fetchArticleDetail()
})
</script>

<template>
    <el-card class="page-container">
        <!-- 头部 -->
        <template #header>
            <div class="header">
                <div class="header-left">
                    <el-button :icon="ArrowLeft" @click="goBack">返回列表</el-button>
                    <span class="header-title">{{ article.title || '文章详情' }}</span>
                </div>
                <div class="header-extra">
                    <el-tag :type="article.state === '已发布' ? 'success' : 'warning'">
                        {{ article.state }}
                    </el-tag>
                </div>
            </div>
        </template>

        <!-- 加载中 -->
        <div v-if="loading" class="loading-wrapper">
            <el-skeleton :rows="10" animated />
        </div>

        <!-- 文章内容 -->
        <div v-else class="article-body">
            <!-- 封面图 -->
            <div v-if="article.coverImg" class="article-cover">
                <el-image
                    :src="article.coverImg"
                    fit="cover"
                    style="width: 100%; max-height: 400px; border-radius: 8px;"
                />
            </div>

            <!-- 元信息 -->
            <el-descriptions :column="2" border class="article-meta">
                <el-descriptions-item label="文章ID" :span="1">
                    {{ article.id }}
                </el-descriptions-item>
                <el-descriptions-item label="文章分类" :span="1">
                    {{ article.categoryId }}
                </el-descriptions-item>
                <el-descriptions-item label="发布状态" :span="1">
                    <el-tag :type="article.state === '已发布' ? 'success' : 'warning'" size="small">
                        {{ article.state }}
                    </el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="创建时间" :span="1">
                    {{ article.createTime }}
                </el-descriptions-item>
                <el-descriptions-item label="更新时间" :span="2">
                    {{ article.updateTime }}
                </el-descriptions-item>
            </el-descriptions>

            <!-- 正文 -->
            <div class="article-content-wrapper">
                <h3 class="content-heading">正文内容</h3>
                <div class="article-content" v-html="article.content"></div>
            </div>
        </div>
    </el-card>
</template>

<style lang="scss" scoped>
.page-container {
    min-height: 100%;
    box-sizing: border-box;
}

.header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .header-left {
        display: flex;
        align-items: center;
        gap: 16px;

        .header-title {
            font-size: 18px;
            font-weight: 600;
        }
    }
}

.loading-wrapper {
    padding: 40px 0;
}

.article-body {
    .article-cover {
        margin-bottom: 24px;
        text-align: center;
    }

    .article-meta {
        margin-bottom: 24px;
    }

    .article-content-wrapper {
        .content-heading {
            margin: 0 0 12px 0;
            font-size: 16px;
            color: #303133;
            border-left: 3px solid var(--el-color-primary);
            padding-left: 10px;
        }

        .article-content {
            padding: 20px;
            background: #fafafa;
            border-radius: 8px;
            line-height: 1.8;
            font-size: 15px;
            color: #333;

            // Quill 编辑器生成的 HTML 样式保留
            :deep(img) {
                max-width: 100%;
                border-radius: 4px;
            }

            :deep(p) {
                margin: 8px 0;
            }

            :deep(h1), :deep(h2), :deep(h3), :deep(h4) {
                margin: 16px 0 8px;
            }

            :deep(blockquote) {
                border-left: 4px solid #ccc;
                padding-left: 16px;
                color: #666;
                margin: 12px 0;
            }

            :deep(pre) {
                background: #f0f0f0;
                padding: 12px;
                border-radius: 4px;
                overflow-x: auto;
            }
        }
    }
}
</style>