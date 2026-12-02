<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                          <el-form-item label="客户名称" prop="name">
                  <el-input
                      v-model="queryParams.name"
                      placeholder="请输入客户名称"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="简称" prop="shortName">
                  <el-input
                      v-model="queryParams.shortName"
                      placeholder="请输入简称"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="公司地址" prop="addr">
                  <el-input
                      v-model="queryParams.addr"
                      placeholder="请输入公司地址"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="邮编" prop="postcode">
                  <el-input
                      v-model="queryParams.postcode"
                      placeholder="请输入邮编"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="电话" prop="tel">
                  <el-input
                      v-model="queryParams.tel"
                      placeholder="请输入电话"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="开户银行" prop="bank">
                  <el-input
                      v-model="queryParams.bank"
                      placeholder="请输入开户银行"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="银行账号" prop="account">
                  <el-input
                      v-model="queryParams.account"
                      placeholder="请输入银行账号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="税号" prop="taxNo">
                  <el-input
                      v-model="queryParams.taxNo"
                      placeholder="请输入税号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="联系人" prop="contact">
                  <el-input
                      v-model="queryParams.contact"
                      placeholder="请输入联系人"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="联系电话" prop="contactTel">
                  <el-input
                      v-model="queryParams.contactTel"
                      placeholder="请输入联系电话"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="客户分类" prop="type">
                  <el-select v-model="queryParams.type" placeholder="请选择客户分类" clearable>
                    <el-option label="请选择字典生成" value=""/>
                  </el-select>
                </el-form-item>

                                                                                                  <el-form-item label="信用等级" prop="creditLevel">
                  <el-input
                      v-model="queryParams.creditLevel"
                      placeholder="请输入信用等级"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="状态" prop="status">
                  <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
                    <el-option label="请选择字典生成" value=""/>
                  </el-select>
                </el-form-item>

                                                                                                                  <el-form-item>
      <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
      <el-button icon="Refresh" @click="resetQuery">重置</el-button>
    </el-form-item>
  </el-form>

  <el-row :gutter="10" class="mb8">
    <el-col :span="1.5">
      <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['sale:customer:add']"
      >新增
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['sale:customer:edit']"
      >修改
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['sale:customer:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['sale:customer:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="customerList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
                                                          <el-table-column label="客户名称" align="center" prop="name"/>
                                                          <el-table-column label="简称" align="center" prop="shortName"/>
                                                          <el-table-column label="公司地址" align="center" prop="addr"/>
                                                          <el-table-column label="邮编" align="center" prop="postcode"/>
                                                          <el-table-column label="电话" align="center" prop="tel"/>
                                                          <el-table-column label="开户银行" align="center" prop="bank"/>
                                                          <el-table-column label="银行账号" align="center" prop="account"/>
                                                          <el-table-column label="税号" align="center" prop="taxNo"/>
                                                          <el-table-column label="联系人" align="center" prop="contact"/>
                                                          <el-table-column label="联系电话" align="center" prop="contactTel"/>
                                                          <el-table-column label="客户分类" align="center" prop="type"/>
                                                          <el-table-column label="信用等级" align="center" prop="creditLevel"/>
                                                          <el-table-column label="状态" align="center" prop="status"/>
                                                                                                                                                                                                          <el-table-column label="备注" align="center" prop="remark"/>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['sale:customer:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['sale:customer:remove']">删除
        </el-button>
      </template>
    </el-table-column>
  </el-table>

  <pagination
      v-show="total>0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
  />

  <!-- 添加或修改客户档案对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="customerRef" :model="form" :rules="rules" label-width="80px">
                                                                                                                                          <el-form-item label="客户名称" prop="name">
                        <el-input v-model="form.name" placeholder="请输入客户名称"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="简称" prop="shortName">
                        <el-input v-model="form.shortName" placeholder="请输入简称"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="公司地址" prop="addr">
                        <el-input v-model="form.addr" placeholder="请输入公司地址"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="邮编" prop="postcode">
                        <el-input v-model="form.postcode" placeholder="请输入邮编"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="电话" prop="tel">
                        <el-input v-model="form.tel" placeholder="请输入电话"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="开户银行" prop="bank">
                        <el-input v-model="form.bank" placeholder="请输入开户银行"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="银行账号" prop="account">
                        <el-input v-model="form.account" placeholder="请输入银行账号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="税号" prop="taxNo">
                        <el-input v-model="form.taxNo" placeholder="请输入税号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="联系人" prop="contact">
                        <el-input v-model="form.contact" placeholder="请输入联系人"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="联系电话" prop="contactTel">
                        <el-input v-model="form.contactTel" placeholder="请输入联系电话"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="客户分类" prop="type">
                        <el-select v-model="form.type" placeholder="请选择客户分类">
                          <el-option label="请选择字典生成" value=""/>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="信用等级" prop="creditLevel">
                        <el-input v-model="form.creditLevel" placeholder="请输入信用等级"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="状态" prop="status">
                        <el-radio-group v-model="form.status">
                          <el-radio label="1">请选择字典生成</el-radio>
                        </el-radio-group>
                      </el-form-item>
                                                                                                                                                                                                                                                                                                                                                                      <el-form-item label="备注" prop="remark">
                        <el-input v-model="form.remark" placeholder="请输入备注"/>
                      </el-form-item>
                                                                    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
                                                                            </div>
</template>

<script setup name="Customer">
  import { listCustomer, getCustomer, delCustomer, addCustomer, updateCustomer, exportCustomer } from "@/api/sale/customer";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                                                                                                                                                                                                                                                                                                                                        
  const customerList = ref([]);
        const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
        const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
                                                                                                                                                                                                                                                                                                                        const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
                                                            name: null,                                                    shortName: null,                                                    addr: null,                                                    postcode: null,                                                    tel: null,                                                    bank: null,                                                    account: null,                                                    taxNo: null,                                                    contact: null,                                                    contactTel: null,                                                    type: null,                                                    creditLevel: null,                                                    status: null,                                                                                                                            },
    rules: {
                                                                                                                                                                                                                                                                                                                                                                                                        }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询客户档案列表 */
  function getList() {
    loading.value = true;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                listCustomer(queryParams.value).then(response => {
            customerList.value = response.rows;
      total.value = response.total;
      loading.value = false;
    });
  }

  // 取消按钮
  function cancel() {
    open.value = false;
    reset();
  }

  // 表单重置
  function reset() {
    form.value = {
                                        id: null,                                                    name: null,                                                    shortName: null,                                                    addr: null,                                                    postcode: null,                                                    tel: null,                                                    bank: null,                                                    account: null,                                                    taxNo: null,                                                    contact: null,                                                    contactTel: null,                                                    type: null,                                                    creditLevel: null,                                                    status: null,                                                    createBy: null,                                                    createTime: null,                                                    updateBy: null,                                                    updateTime: null,                                                    remark: null                        };
          proxy.resetForm("customerRef");
  }

  /** 搜索按钮操作 */
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  /** 重置按钮操作 */
  function resetQuery() {
                                                                                                                                                                                                                                                                                                                          proxy.resetForm("queryRef");
    handleQuery();
  }

  // 多选框选中数据
  function handleSelectionChange(selection) {
    ids.value = selection.map(item => item.id);
    single.value = selection.length != 1;
    multiple.value = !selection.length;
  }

  /** 新增按钮操作 */
  function handleAdd() {
    reset();
    open.value = true;
    title.value = "添加客户档案";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getCustomer(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                                                                                                                                                                                                                  open.value = true;
      title.value = "修改客户档案";
    });
  }

  function submitForm() {
    proxy.$refs["customerRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                                                                                                                                                                        if (form.value.id != null) {
          updateCustomer(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addCustomer(form.value).then(response => {
            proxy.$modal.msgSuccess("新增成功");
            open.value = false;
            getList();
          });
        }
      }
    });
  }

  /** 删除按钮操作 */
  function handleDelete(row) {
    const _ids = row.id || ids.value;
    proxy.$modal.confirm('是否确认删除客户档案编号为"' + _ids + '"的数据项？').then(function() {
      return delCustomer(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有客户档案数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportCustomer(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
