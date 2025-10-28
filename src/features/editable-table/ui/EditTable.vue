<template>
  <div class="table-wrap">
    <n-data-table
      :columns="columns"
      :data="rows"
      :row-key="rowKey"
      :bordered="false"
      size="small"
    />
  </div>
</template>

<script setup lang="ts">
import { reactive, h, type Component } from "vue";
import type { DataTableColumns } from "naive-ui";
import type { TableRow } from "../models/TableRow";
import { mockTableData } from "@/features/editable-table/models/mocks/tableData.mock";
import { NSwitch, NDatePicker, NInputNumber } from "naive-ui";
import { parseRuNumber } from "@/shared/lib/parseRuNumber";

const rows = reactive<TableRow[]>([...mockTableData]);
const rowKey = (row: TableRow) => row.id;

const recalcPrice = (row: TableRow) => {
  const priceNotNds = Number(row.priceNotNds ?? 0);
  const nds = Number(row.nds ?? 0);
  row.price = +(priceNotNds + (priceNotNds * nds) / 100).toFixed(2);
};

function outObjecttoConsole(row: TableRow) {
  //вывод в консоль для отладки объект
  const obj = {
    id: row.id,
    isActual: row.isActual,
    price: row.price,
    priceNotNds: row.priceNotNds,
    nds: row.nds,
    priceEndDate: row.priceEndDate,
  };
  console.log(obj);
}

const columns: DataTableColumns<TableRow> = [
  {
    key: "steName",
    title: "Наименование СТЕ",
    sorter: "default",
    render: (row) => {
      return h("div", { style: "text-transform: uppercase;" }, row.steName);
    },
  },
  {
    key: "isActual",
    title: "В наличие",
    width: 90,
    render(row) {
      return h("div", { style: "display:flex;justify-content:center;" }, [
        h(NSwitch, {
          value: row.isActual,
          "onUpdate:value": (val: boolean) => {
            row.isActual = val;
            recalcPrice(row);
            outObjecttoConsole(row);
          },
        }),
      ]);
    },
  },
  {
    key: "priceEndDate",
    title: "Срок действия предоставленных сведений",
    width: 260,
    render(row) {
      return h(NDatePicker as unknown as Component, {
        type: "date",
        valueFormat: "yyyy-MM-dd",
        clearable: true,
        formattedValue: row.priceEndDate,
        disabled: !row.isActual,
        "onUpdate:formattedValue": (val: string | null) => {
          row.priceEndDate = val;
          outObjecttoConsole(row);
        },
      });
    },
  },
  {
    key: "priceNotNds",
    title: "Цена, руб. без НДС",
    width: 200,
    render(row) {
      return h(NInputNumber as unknown as Component, {
        value: row.priceNotNds,
        min: 0,
        precision: 2,
        clearable: true,
        placeholder: "0.00",
        disabled: !row.isActual,
        parse: (input: string) => {
          const valNum = parseRuNumber(input);
          return Number.isNaN(valNum) ? null : valNum;
        },
        format: (value: number | null) =>
          value == null
            ? ""
            : value.toLocaleString("ru-RU", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
        "onUpdate:value": (val: number | null) => {
          row.priceNotNds = val ?? 0;
          recalcPrice(row);
          outObjecttoConsole(row);
        },
      });
    },
  },
  {
    key: "nds",
    title: "НДС, %",
    width: 130,
    render(row) {
      return h(NInputNumber as unknown as Component, {
        value: row.nds,
        min: 0,
        max: 100,
        precision: 2,
        clearable: true,
        placeholder: "0",
        disabled: !row.isActual,
        parse: (input: string) => {
          const valNum = parseFloat(input.replace(",", "."));
          return Number.isNaN(valNum) ? null : valNum;
        },
        format: (value: number | null) =>
          value == null
            ? ""
            : value.toLocaleString("ru-RU", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
        "onUpdate:value": (val: number | null) => {
          row.nds = val ?? 0;
          recalcPrice(row);
          outObjecttoConsole(row);
        },
      });
    },
  },
  {
    key: "price",
    title: "Цена, руб. с НДС",
    width: 200,
    render: (row) =>
      (row.price ?? 0).toLocaleString("ru-RU", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
  },
  {
    key: "fillEndDate",
    title: "Срок заполнения",
    width: 180,
    render: (row) => row.fillEndDate,
  },
];
</script>

<style scoped>
.table-wrap {
  width: 100%;
  overflow-x: auto;
}

@media (max-width: 1024px) {
  :deep(.n-data-table) {
    font-size: 12px;
  }

  :deep(.n-data-table .n-data-table-th),
  :deep(.n-data-table .n-data-table-td) {
    padding: 8px 10px;
    white-space: nowrap;
  }

  /* Закрепляем первую колонку (имя) при горизонтальном скролле для удобства */
  :deep(.n-data-table .n-data-table-td:first-child),
  :deep(.n-data-table .n-data-table-th:first-child) {
    position: sticky;
    left: 0;
    background: var(--n-td-color-striped, #fff);
    z-index: 1;
  }
}
</style>
