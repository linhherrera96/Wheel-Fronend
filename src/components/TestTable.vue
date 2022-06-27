<template>
  <div class="hello">
    <b-table
      v-bind:items="dataTable"
      v-bind:fields="fields"
      hover
      responsive
      thead-class="header-custom"
    >
      <template v-if="dataTable.length === 0" #top-row>
        <td v-bind:colspan="fields.length" class="message-no-item">{{messageTable.NO_ITEM}}</td>
      </template>
    </b-table>
  </div>
</template>

<script>
import '../assets/scss/test.scss';
import { tableFields } from '@/utils/table-fields'
import { Message } from '@/utils/message'

export default {
  name: 'HelloWorld',
  props: {
    msg: String
  },
  data() {
    return {
      messageTable: Message.DATA_TABLE,
      fields: tableFields.LIST_USER_ADMIN,
      dataTable: [
        {
          id: 1,
          fullname: 'dev1'
        },
        {
          id: 2,
          fullname: 'dev2'
        },
        {
          id: 3,
          fullname: 'dev3'
        },
        {
          id: 4,
          fullname: 'dev4'
        },
      ],
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
