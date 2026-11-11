<template>
  <div class="app-container">
    <!-- 搜索区：模型名称 -->
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="模型名称" prop="modelName">
        <el-input
          v-model="queryParams.modelName"
          placeholder="请输入模型名称"
          clearable
          style="width: 200px"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 按钮区 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="Plus" @click="handleAdd">新建</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete">删除</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- 列表：编号、模型名称、产品、产品型号、产品规格、产品单位、操作 -->
    <el-table v-loading="loading" :data="productModelList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="编号" align="center" prop="id" width="80" />
      <el-table-column label="模型名称" align="center" prop="modelName" />
      <el-table-column label="产品" align="center" prop="productName" />
      <el-table-column label="产品型号" align="center" prop="productModel" />
      <el-table-column label="产品规格" align="center" prop="productSpecification" />
      <el-table-column label="产品单位" align="center" prop="productUnit" width="90" />
      <el-table-column label="操作" align="center" width="150">
        <template #default="scope">
          <el-button type="text" icon="Edit" @click="handleUpdate(scope.row)">修改</el-button>
          <el-button type="text" icon="Delete" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 新建 / 修改 对话框 -->
    <el-dialog :title="title" v-model="open" width="900px" append-to-body>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <!-- 上半部分 -->
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品" prop="materialId">
              <el-input v-model="form.productName" readonly placeholder="点击【选择】按钮选择产品">
                <template #append>
                  <el-button icon="Search" @click="openMaterial('master', -1)">选择</el-button>
                </template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品型号">
              <el-input v-model="form.productModel" disabled placeholder="选择产品后自动带出" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品规格">
              <el-input v-model="form.productSpecification" disabled placeholder="选择产品后自动带出" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="模型名称" prop="modelName">
              <el-input v-model="form.modelName" placeholder="请输入模型名称" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 下半部分：产品建模明细信息 -->
        <el-divider content-position="left">产品建模明细信息</el-divider>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" plain icon="Plus" @click="handleAddDetail">添加</el-button>
          </el-col>
        </el-row>
        <el-table :data="form.mesProductModelDetailList" border size="small">
          <el-table-column label="序号" type="index" width="60" align="center" />
          <el-table-column label="物料" width="280" align="center">
            <template #default="scope">
              <el-input v-model="scope.row.materialName" readonly placeholder="点击【选择】按钮选择物料">
                <template #append>
                  <el-button icon="Search" @click="openMaterial('detail', scope.$index)">选择</el-button>
                </template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="型号" align="center" prop="materialModel" />
          <el-table-column label="规格" align="center" prop="materialSpecification" />
          <el-table-column label="单位" align="center" prop="materialUnit" width="80" />
          <el-table-column label="备注" align="center" width="200">
            <template #default="scope">
              <el-input v-model="scope.row.detailRemark" placeholder="请输入备注" />
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="80">
            <template #default="scope">
              <el-button type="text" icon="Delete" @click="handleDeleteDetail(scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 选择物料档案 对话框 -->
    <el-dialog title="选择物料档案" v-model="materialOpen" width="1050px" append-to-body>
      <el-row :gutter="10">
        <el-col :span="4">
          <el-tree
            :data="categoryTree"
            :props="{ label: 'label', children: 'children' }"
            default-expand-all
            highlight-current
            @node-click="handleCategoryClick"
          />
        </el-col>
        <el-col :span="20">
          <el-table v-loading="materialLoading" :data="materialList" height="400" size="small">
            <el-table-column label="编号" align="center" prop="id" width="70" />
            <el-table-column label="物料编码" align="center" prop="code" />
            <el-table-column label="物料名称" align="center" prop="name" />
            <el-table-column label="型号" align="center" prop="model" />
            <el-table-column label="规格" align="center" prop="specification" />
            <el-table-column label="单位" align="center" prop="unit" width="70" />
            <el-table-column label="单价" align="center" prop="price" width="90" />
            <el-table-column label="类型" align="center" prop="type" width="90">
              <template #default="scope">
                <span>{{ scope.row.type === '1' ? '成品' : '原材料' }}</span>
              </template>
            </el-table-column>
            <el-table-column label="备注" align="center" prop="remark" />
            <el-table-column label="操作" align="center" width="80">
              <template #default="scope">
                <el-button type="text" icon="Check" @click="chooseMaterial(scope.row)">选择</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script setup name="ProductModel">
import { ref, reactive, toRefs, getCurrentInstance } from 'vue'
import {
  listProductModel,
  getProductModel,
  addProductModel,
  updateProductModel,
  delProductModel
} from '@/api/mesModel/productModel'
import { listMaterialInfo } from '@/api/material/materialInfo'

const { proxy } = getCurrentInstance()

const productModelList = ref([])
const loading = ref(true)
const showSearch = ref(true)
const total = ref(0)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const title = ref('')
const open = ref(false)
const materialOpen = ref(false)
const materialLoading = ref(false)
const materialList = ref([])
// 题目要求的静态两级目录：根目录 分类；一级 零件 / 成品
const categoryTree = ref([{ label: '分类', children: [{ label: '零件' }, { label: '成品' }] }])
const chooseTarget = ref('master')
const chooseIndex = ref(-1)
const formRef = ref(null)

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    modelName: null
  },
  rules: {
    materialId: [{ required: true, message: '产品不能为空', trigger: 'change' }],
    modelName: [{ required: true, message: '模型名称不能为空', trigger: 'blur' }]
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询产品建模列表 */
function getList() {
  loading.value = true
  listProductModel(queryParams.value).then(response => {
    productModelList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

function resetQuery() {
  queryParams.value.modelName = null
  queryParams.value.pageNum = 1
  getList()
}

function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.id)
  single.value = selection.length !== 1
  multiple.value = !selection.length
}

function reset() {
  form.value = {
    id: null,
    materialId: null,
    modelName: null,
    productName: null,
    productModel: null,
    productSpecification: null,
    productUnit: null,
    remark: null,
    mesProductModelDetailList: []
  }
  if (formRef.value) {
    formRef.value.resetFields()
  }
}

/** 新建 */
function handleAdd() {
  reset()
  open.value = true
  title.value = '添加产品建模'
}

/** 修改：主表 + 明细一起回显 */
function handleUpdate(row) {
  reset()
  const id = row.id || ids.value[0]
  getProductModel(id).then(response => {
    const res = response.data
    if (!res.mesProductModelDetailList) {
      res.mesProductModelDetailList = []
    }
    form.value = res
    open.value = true
    title.value = '修改产品建模'
  })
}

function cancel() {
  open.value = false
  reset()
}

/** 明细加一行 */
function handleAddDetail() {
  if (!form.value.mesProductModelDetailList) {
    form.value.mesProductModelDetailList = []
  }
  form.value.mesProductModelDetailList.push({
    materialId: null,
    materialName: null,
    materialModel: null,
    materialSpecification: null,
    materialUnit: null,
    detailRemark: null
  })
}

function handleDeleteDetail(index) {
  form.value.mesProductModelDetailList.splice(index, 1)
}

/** 打开选料对话框 */
function openMaterial(target, index) {
  chooseTarget.value = target
  chooseIndex.value = index
  materialOpen.value = true
  getMaterialList()
}

function getMaterialList(categoryId) {
  materialLoading.value = true
  const query = { pageNum: 1, pageSize: 100 }
  if (categoryId) {
    query.categoryId = categoryId
  }
  listMaterialInfo(query).then(response => {
    materialList.value = response.rows
    materialLoading.value = false
  })
}

function handleCategoryClick(node) {
  // 树节点没有真实分类 id 时，直接查全部物料
  getMaterialList(node.id)
}

/** 选中物料后自动填写 */
function chooseMaterial(row) {
  if (chooseTarget.value === 'master') {
    form.value.materialId = row.id
    form.value.productName = row.name
    form.value.productModel = row.model
    form.value.productSpecification = row.specification
    form.value.productUnit = row.unit
  } else {
    const item = form.value.mesProductModelDetailList[chooseIndex.value]
    item.materialId = row.id
    item.materialName = row.name
    item.materialModel = row.model
    item.materialSpecification = row.specification
    item.materialUnit = row.unit
  }
  materialOpen.value = false
}

/** 确定：主表 + 明细一次提交，后端事务里自动插/删明细 */
function submitForm() {
  formRef.value.validate(valid => {
    if (!valid) return
    const payload = JSON.parse(JSON.stringify(form.value))
    if (payload.id != null) {
      updateProductModel(payload).then(() => {
        proxy.$modal.msgSuccess('修改成功')
        open.value = false
        getList()
      })
    } else {
      addProductModel(payload).then(() => {
        proxy.$modal.msgSuccess('新建成功')
        open.value = false
        getList()
      })
    }
  })
}

/** 删除 */
function handleDelete(row) {
  const delIds = row.id || ids.value
  proxy.$modal.confirm('是否确认删除产品建模编号为"' + delIds + '"的数据项?').then(() => {
    return delProductModel(delIds)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess('删除成功')
  }).catch(() => {})
}

getList()
</script>
