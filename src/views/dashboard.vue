<template>
  <div class="layoutAdmin d-flex flex-column">
    <div
      class="layoutAdmin-header d-flex justify-content-end align-items-center"
    >
      <div class="layoutAdmin-header-logout" v-on:click="logout()">
        Đăng xuất
      </div>
    </div>
    <div class="layoutAdmin-main d-flex justify-content-center">
      <div class="layoutAdmin-main-content">
        <h2 class="d-flex justify-content-center mb-5">
          Danh sách giải thưởng
        </h2>
        <b-container fluid>
          <b-row class="align-items-end mb-4">
            <b-col cols="12" lg="2" class="label-search">
              <b-form-group
                label="Mã Khách hàng:"
                style="margin-bottom: unset !important"
              >
                <b-form-input
                  v-model="id"
                  placeholder="Mã Khách hàng"
                ></b-form-input>
              </b-form-group>
            </b-col>
            <b-col cols="12" lg="3">
              <b-form-group
                label="Nhà Phân phối:"
                style="margin-bottom: unset !important"
              >
                <b-form-input
                  v-model="distributor"
                  placeholder="Nhà Phân phối"
                ></b-form-input>
              </b-form-group>
            </b-col>
            <b-col cols="12" lg="3">
              <b-form-group
                label="Tên Nhân Viên:"
                style="margin-bottom: unset !important"
              >
                <b-form-input
                  v-model="user_name"
                  placeholder="Tên Nhân Viên"
                ></b-form-input>
              </b-form-group>
            </b-col>
            <b-col cols="12" lg="2">
              <b-button class="w-100 btn-search" v-on:click="searchHistory()"
                >Tìm kiếm</b-button
              >
            </b-col>
            <b-col cols="12" lg="2">
              <b-button v-on:click="reset()" class="w-100">Reset</b-button>
            </b-col>
          </b-row>
        </b-container>
        <b-table
          v-bind:items="dataTable"
          v-bind:fields="fields"
          hover
          responsive
          thead-class="header-custom"
          class="table-custom"
        >
          <template v-if="dataTable.length === 0" #top-row>
            <td
              v-bind:colspan="fields.length"
              class="message-no-item d-flex justify-content-center w-100"
            >
              {{ messageTable.NO_ITEM }}
            </td>
          </template>
          <template #cell(user)="data">
            {{ data.item.user.name }}
          </template>
          <template #cell(first_last_name)="data">
            {{ data.item.user.first_last_name }}
          </template>
          <template #cell(distributor)="data">
            {{ data.item.user.distributor.name }}
          </template>
          <template #cell(20k)="data">
            {{ data.item.rewards[0].reward_count }}
          </template>
          <template #cell(mitom)="data">
            {{ data.item.rewards[1].reward_count }}
          </template>
          <template #cell(30k)="data">
            {{ data.item.rewards[2].reward_count }}
          </template>
          <template #cell(nuocmam)="data">
            {{ data.item.rewards[3].reward_count }}
          </template>
          <template #cell(50k)="data">
            {{ data.item.rewards[4].reward_count }}
          </template>
          <template #cell(100k)="data">
            {{ data.item.rewards[5].reward_count }}
          </template>
          <template #cell(500k)="data">
            {{ data.item.rewards[6].reward_count }}
          </template>
          <template #cell(Iphone_13)="data">
            {{ data.item.rewards[7].reward_count }}
          </template>
        </b-table>
        <b-button
          variant="success"
          v-if="this.dataTable.length > 0"
          v-on:click="exportCSVEvent()"
          >Xuất file</b-button
        >
        <b-button variant="success" v-else :disabled="true">Xuất file</b-button>
      </div>
    </div>
    <Pagination
    :totalpage="totalPage"
    :currentPage="currentPage"
    v-on:update-page="updatePage"
  />
  </div>
</template>

<script>
import { tableFields } from "@/utils/table-fields";
import { Message } from "@/utils/message";
import { mapActions, mapGetters } from "vuex";
import Pagination from "../components/Pagination.vue";

export default {
  name: "dashboard",
  layout: "admin",
  components: {
    Pagination
  },
  data() {
    return {
      messageTable: Message.DATA_TABLE,
      fields: tableFields.LIST_REWARD,
      dataTable: [],
      listCSV: [],
      headers: [],
      distributor: "",
      id: "",
      user_name:"",
      currentPage: 1,
      totalPage: 1,
      perPage: 100
    };
  },
  emits: ["update_page"],
  created() {
    const token = localStorage.getItem("token_admin");
    if (token) {
    } else {
      this.$router.push("/admin/login");
      location.reload();
    }
    this.getListHistoryAll();
  },
  computed: {
    ...mapGetters(["listHistory", "message", "success", "error"]),
  },
  watch: {
    listHistory() {
      this.dataTable = this.listHistory.data;
      this.totalPage = this.listHistory.last_page;
    },
  },
  methods: {
    ...mapActions({ getListHistory: "getListHistory" }),
    ...mapActions({ getListHistoryAll: "getListHistoryAll" }),

    updatePage(page) {
      this.currentPage = page;
      const dataForm = {
        customer_id: this.id,
        distributor: this.distributor,
        user_name: this.user_name,
        page: this.currentPage,
        per_page: this.perPage
      };
      this.getListHistory(dataForm);
    },

    logout() {
      this.$router.push("/admin/login");
      localStorage.removeItem("token_admin");
      location.reload();
    },

    exportCSVEvent() {
      if (this.dataTable.length > 0) {
        this.listCSV = [];
        this.headers = [];
        for (var i = 0; i < this.dataTable.length; i++) {
          this.listCSV.push({
            user: this.dataTable[i].user.name,
            first_last_name: this.dataTable[i].user.first_last_name,
            distributor: this.dataTable[i].user.distributor.name,
            customer_id: this.dataTable[i].customer_id,
            date_reward: this.dataTable[i].date_reward,
            turn_number: this.dataTable[i].turn_number,
            purchase_quantity: this.dataTable[i].purchase_quantity,
            "20k": this.dataTable[i].rewards[0].reward_count,
            "30k": this.dataTable[i].rewards[2].reward_count,
            mitom: this.dataTable[i].rewards[1].reward_count,
            nuocmam: this.dataTable[i].rewards[3].reward_count,
            "50k": this.dataTable[i].rewards[4].reward_count,
            "100k": this.dataTable[i].rewards[5].reward_count,
            "500k": this.dataTable[i].rewards[6].reward_count,
            Iphone_13: this.dataTable[i].rewards[7].reward_count,
          });
        }
        let csvContent = "data:text/csv;charset=utf-8,";
        for (var j = 0; j < this.fields.length; j++) {
          this.headers.push(this.fields[j]["label"]);
        }
        csvContent += [
          Object.values(this.headers),
          ...this.listCSV.map((item) => Object.values(item)),
        ]
          .join("\n")
          .replace(/(^\[),|(\]$)/gm, "");

        var date = new Date();
        var timestamp = this.formatDate(date);
        const data = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", data);
        link.setAttribute("download", "vongquaycungdinh" + timestamp + "_" + this.currentPage + ".csv");
        link.click();
      }
    },

    formatDate(date) {
      var d = new Date(date),
        month = "" + (d.getMonth() + 1),
        day = "" + d.getDate(),
        year = d.getFullYear();

      if (month.length < 2) month = "0" + month;
      if (day.length < 2) day = "0" + day;

      return [year, month, day].join("");
    },

    searchHistory() {
      const dataForm = {
        customer_id: this.id,
        distributor: this.distributor,
        user_name: this.user_name,
        page: this.currentPage,
        per_page: this.perPage
      };
      this.getListHistory(dataForm);
    },

    reset() {
      this.id = "";
      this.distributor = "";
      this.user_name = ""
      this.getListHistoryAll();
    },
  },
};
</script>

<style lang="scss">
.layoutAdmin {
  width: 100vh;
  height: 100%;
  &-header {
    height: 80px;
    background: rgb(77, 162, 223);
    padding: 0 50px;
    color: white;
    font-size: 18px;
    font-weight: 600;
    &-logout {
      cursor: pointer;
    }
  }
  &-main {
    min-height: calc(100vh - 80px);
    padding-top: 50px;
    &-content {
      width: 80%;
      .table-custom {
        border: 1px solid #c4c4c4;
        // &::-webkit-scrollbar {
        //   display: none;
        // }
      }
    }
    .header-custom {
      background: #4a4a4a;
      color: #fff;
    }
    .btn-print {
      background: #4a4a4a;
      padding: 10px;
      cursor: pointer;
      color: #fff;
      text-decoration: none;
      border-radius: 5px;
      margin-top: 20px;
    }
  }
  @media only screen and (max-width: 768px) {
    .btn-search {
      margin: 20px 0;
    }
    .label-search {
      margin-bottom: 20px;
    }
  }
}
</style>
