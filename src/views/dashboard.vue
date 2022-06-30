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
          <template #cell(20k)="data">
            {{ data.item.rewards[0].reward_count }}
          </template>
          <template #cell(30k)="data">
            {{ data.item.rewards[1].reward_count }}
          </template>
          <template #cell(50k)="data">
            {{ data.item.rewards[2].reward_count }}
          </template>
          <template #cell(100k)="data">
            {{ data.item.rewards[3].reward_count }}
          </template>
          <template #cell(500k)="data">
            {{ data.item.rewards[4].reward_count }}
          </template>
          <template #cell(Iphone_13)="data">
            {{ data.item.rewards[5].reward_count }}
          </template>
        </b-table>
        <b-button variant="success" v-if="this.dataTable.length > 0" v-on:click="exportCSVEvent()">Xuất file</b-button>
        <b-button variant="success" v-else :disabled="true">Xuất file</b-button>
      </div>
    </div>
  </div>
</template>

<script>
import { tableFields } from "@/utils/table-fields";
import { Message } from "@/utils/message";
import { mapActions, mapGetters } from "vuex";
export default {
  name: "dashboard",
  layout: "admin",
  data() {
    return {
      messageTable: Message.DATA_TABLE,
      fields: tableFields.LIST_REWARD,
      dataTable: [],
      listCSV: [],
      headers: [],
    };
  },
  created() {
    const token = localStorage.getItem("token_admin");
    if (token) {
    } else {
      this.$router.push("/admin/login");
      location.reload();
    }
    this.getListHistory();
  },
  computed: {
    ...mapGetters(["listHistory", "message", "success", "error"]),
  },
  watch: {
    listHistory() {
      this.dataTable = this.listHistory.data;
    },
  },
  methods: {
    ...mapActions({ getListHistory: "getListHistory" }),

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
            index: i + 1,
            user_id: this.dataTable[i].user_id,
            user: this.dataTable[i].user,
          });
        }
        let csvContent = "data:text/csv;charset=utf-8,";
        for (var j = 1; j < this.fields.length; j++) {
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
        link.setAttribute("download", "vongquaycungdinh" + timestamp + ".csv");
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
    padding-top: 100px;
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
}
</style>
