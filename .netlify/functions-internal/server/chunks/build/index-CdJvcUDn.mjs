import { defineComponent, ref, computed, mergeProps, unref, shallowRef, getCurrentInstance, provide, cloneVNode, h, createElementBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import { A as ActionButton } from './ActionButton-DP32jsB8.mjs';
import { Chart, Title, Tooltip, Legend, ArcElement, CategoryScale } from 'chart.js';

defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
const clientOnlySymbol = Symbol.for("nuxt:client-only");
const __nuxt_component_0 = defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  ...false,
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) {
      vm._nuxtClientOnly = true;
    }
    provide(clientOnlySymbol, true);
    return () => {
      if (mounted.value) {
        const vnodes = slots.default?.();
        if (vnodes && vnodes.length === 1) {
          return [cloneVNode(vnodes[0], attrs)];
        }
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return h(slot);
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = props.fallbackTag || props.placeholderTag || "span";
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "SearchInput",
  __ssrInlineRender: true,
  props: {
    placeholder: { type: String, default: "Type in to Search" }
  },
  emits: ["search"],
  setup(__props, { emit: __emit }) {
    const query = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex items-center border rounded-md px-4 py-3 w-full max-w-sm bg-[#E3DDDDAB] border-none shadow-md shadow-black/25" }, _attrs))}><svg class="w-8 h-8 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"></path></svg><input type="text"${ssrRenderAttr("placeholder", __props.placeholder)}${ssrRenderAttr("value", unref(query))} class="outline-none w-full text-sm text-black ml-2"></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/SearchInput.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const SearchInput = Object.assign(_sfc_main$3, { __name: "UiSearchInput" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "OverallCard",
  __ssrInlineRender: true,
  props: {
    title: String,
    value: [String, Number],
    percent: [String, Number]
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-[#F4EFEF] shadow-md shadow-black/25 rounded-lg p-4 w-full" }, _attrs))}><div><h3 class="text-[#71717A] text-xs">${ssrInterpolate(__props.title)}</h3><div class="flex items-end justify-between mt-1"><p class="text-xl font-bold text-[#18181B]">${ssrInterpolate(__props.value)} Bath</p><div class="text-right text-xs text-green-500 font-semibold"> +${ssrInterpolate(__props.percent)}% </div></div></div></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/OverallCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const OverallCard = Object.assign(_sfc_main$2, { __name: "UiOverallCard" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SummaryCard",
  __ssrInlineRender: true,
  props: {
    title: String,
    count: [String, Number],
    color: String
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-[#F4EFEF] shadow-md shadow-black/25 rounded-lg p-4 w-full cursor-pointer" }, _attrs))}><h3 class="text-[#71717A] text-xs">${ssrInterpolate(__props.title)}</h3><div class="flex-1 flex items-center justify-center flex-col py-4" style="${ssrRenderStyle({ color: __props.color })}"><div><p class="text-6xl font-bold">${ssrInterpolate(__props.count)}</p></div><div><h1 class="text-2xl font-bold mt-2">BILLS</h1></div></div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/SummaryCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const SummaryCard = Object.assign(_sfc_main$1, { __name: "UiSummaryCard" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  emits: ["add"],
  setup(__props) {
    Chart.register(Title, Tooltip, Legend, ArcElement, CategoryScale);
    const activeTab = ref("All BILL");
    const tabs = ["All BILL", "Paid", "Pending", "Late"];
    const bills = [
      { id: 1, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
      {
        id: 2,
        name: "Internet",
        amount: 200,
        duedate: "Oct 08",
        status: "Pending"
      },
      { id: 3, name: "Internet", amount: 300, duedate: "Oct 08", status: "Late" },
      { id: 4, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" },
      { id: 5, name: "Internet", amount: 200, duedate: "Oct 08", status: "Paid" }
    ];
    const filteredBills = computed(() => {
      if (activeTab.value === "All BILL") return bills;
      return bills.filter((b) => b.status.toLowerCase() == activeTab.value.toLowerCase());
    });
    const statusCount = computed(() => ({
      Paid: filteredBills.value.filter((b) => b.status.toLowerCase() === "paid").length,
      Pending: filteredBills.value.filter((b) => b.status.toLowerCase() === "pending").length,
      Lated: filteredBills.value.filter((b) => b.status.toLowerCase() === "late").length
    }));
    computed(() => ({
      labels: ["PAID", "PENDING", "LATED"],
      datasets: [
        {
          data: Object.values(statusCount.value),
          backgroundColor: ["#22C55E", "#E5C02FAD", "#DD5151"]
        }
      ]
    }));
    const stats = ref({
      total: 1e3,
      paid: 0,
      totalPercent: 36
    });
    const Summary = ref({
      count: 2
    });
    const tabCounts = {
      "All BILL": 12,
      Paid: 8,
      Pending: 10,
      Late: 2
    };
    const tabColors = {
      "All BILL": "border-[#519BDD]",
      Paid: "border-[#22C55E]",
      Pending: "border-[#E5C02F]",
      Late: "border-[#FF0105]"
    };
    const badgeColors = {
      "All BILL": "bg-[#85CBF0] text-[#519BDD]",
      Paid: "bg-[#38E84D8C]/50 text-[#2DA849]",
      Pending: "bg-[#E5C02F66]/40 text-[#EC780CAD]/50",
      Late: "bg-[#FF010524]/75 text-[#FF0105]"
    };
    const bgstatus = {
      Paid: "bg-[#2DA84987] text-[#13802C]",
      Pending: "bg-[#E5C02F80] text-[#B6B644]",
      Late: "bg-[#A82D2D87] text-[#9C191B]"
    };
    const handleAllBillPAID = () => {
      activeTab.value = "Paid";
      console.log(" กดดูบิลจ่ายทั้งหมด");
    };
    const handleAllBillLATED = () => {
      activeTab.value = "Late";
      console.log(" กดดูบิลค้างจ่ายทั้งหมด");
    };
    const handleAllBillPENDING = () => {
      activeTab.value = "Pending";
      console.log(" กดดูบิลรอจ่ายทั้งหมด");
    };
    const handleAddBill = () => {
      console.log(" เพิ่ม");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "p-4" }, _attrs))}><div><div class="flex justify-between items-center">`);
      _push(ssrRenderComponent(SearchInput, null, null, _parent));
      _push(`<div class="flex items-center gap-16 p-2"><div class="flex gap-3 items-center"><div class="rounded-full bg-[#D9D9D9] w-10 h-10"></div><h1 class="font-medium">USER</h1></div><button class="bg-[#E64B4B] text-sm text-white rounded-md px-1 py-0.5"> LOG OUT </button></div></div><h1 class="text-3xl mt-6">Overview</h1><div class="mt-4 flex flex-col md:flex-row gap-4 pr-0 md:pr-6"><div class="flex-1 w-full"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">`);
      _push(ssrRenderComponent(OverallCard, {
        title: "All Bills",
        value: unref(stats).total,
        percent: unref(stats).totalPercent
      }, null, _parent));
      _push(ssrRenderComponent(OverallCard, {
        title: "Paid",
        value: unref(stats).total,
        percent: unref(stats).totalPercent
      }, null, _parent));
      _push(ssrRenderComponent(OverallCard, {
        title: "PENDING",
        value: unref(stats).total,
        percent: unref(stats).totalPercent
      }, null, _parent));
      _push(`</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">`);
      _push(ssrRenderComponent(SummaryCard, {
        title: "PAID",
        count: unref(Summary).count,
        color: "#22c55e",
        onClick: handleAllBillPAID
      }, null, _parent));
      _push(ssrRenderComponent(SummaryCard, {
        title: "LATED",
        count: unref(Summary).count,
        color: "#FF0105",
        onClick: handleAllBillLATED
      }, null, _parent));
      _push(ssrRenderComponent(SummaryCard, {
        title: "PENDING",
        count: unref(Summary).count,
        color: "#E5C02F",
        onClick: handleAllBillPENDING
      }, null, _parent));
      _push(`</div></div><div class="w-full md:w-1/3 bg-[#F4EFEF] p-4 shadow-md shadow-black/25 rounded-lg mt-4 md:mt-0"><div><h1 class="text-[#71717A]">CHART</h1><div class="flex justify-center">`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div></div></div></div><div class="container mt-4 flex justify-between pr-6 items-end"><div class="flex gap-2 border-b border-gray-300 mb-4 justify-between w-full max-w-5xl"><!--[-->`);
      ssrRenderList(tabs, (tab) => {
        _push(`<button class="${ssrRenderClass([[
          unref(activeTab) === tab ? `border-b-2 ${tabColors[tab]} ` : "text-black"
        ], "pb-2 font-medium text-black max-w-40 flex-1 text-center px-1 flex justify-center gap-2 items-center"])}">${ssrInterpolate(tab)} <span class="${ssrRenderClass([badgeColors[tab], "px-4 py-0.5 rounded-md text-xs font-bold"])}">${ssrInterpolate(tabCounts[tab])}</span></button>`);
      });
      _push(`<!--]--></div><div>`);
      _push(ssrRenderComponent(ActionButton, {
        label: "ADD",
        variant: "add",
        onClick: handleAddBill
      }, null, _parent));
      _push(`</div></div><div class="pr-6"><div class="w-full mt-4 flex flex-col gap-3"><div class="grid grid-cols-[1fr_2fr_2fr_2fr_2fr_1fr] bg-[#E8DED0] rounded-lg"><div class="p-3 border border-[#0000002B] border-x-0 border-l-1 rounded-l-lg font-normal text-center"> ID </div><div class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"> NAME </div><div class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"> AMOUNT </div><div class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"> DUEDATE </div><div class="p-3 border border-[#0000002B] border-x-0 font-normal text-center"> STATUS </div><div class="p-3 border border-[#0000002B] border-x-0 border-r-1 rounded-r-lg"></div></div><!--[-->`);
      ssrRenderList(unref(filteredBills), (bill) => {
        _push(`<div class="grid grid-cols-[1fr_2fr_2fr_2fr_2fr_1fr] gap-0 bg-white rounded-lg shadow-md border border-gray-200 text-center"><div class="p-3 border-gray-200 text-[#519BDD] text-center flex justify-center items-center">${ssrInterpolate(bill.id)}</div><div class="p-3 border-gray-200 flex justify-center items-center">${ssrInterpolate(bill.name)}</div><div class="p-3 border-gray-200 flex justify-center items-center">THB ${ssrInterpolate(bill.amount)}</div><div class="p-3 border-gray-200 text-[#00000047] flex justify-center items-center">${ssrInterpolate(bill.duedate)}</div><div class="p-3 capitalize flex justify-center items-center"><h1 class="${ssrRenderClass([[bgstatus[bill.status]], "w-fit py-1 px-6 rounded-md"])}">${ssrInterpolate(bill.status)}</h1></div><div class="p-1 flex justify-center items-center"><button class="bg-[#519BDD91] p-1 rounded-sm"><svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="cursor-pointer hover:scale-110 transition-transform"><path d="M8.29289 3.70711L1 11V15H5L12.2929 7.70711L8.29289 3.70711Z" fill="#519BDD"></path><path d="M9.70711 2.29289L13.7071 6.29289L15.1716 4.82843C15.702 4.29799 16 3.57857 16 2.82843C16 1.26633 14.7337 0 13.1716 0C12.4214 0 11.702 0.297995 11.1716 0.828428L9.70711 2.29289Z" fill="#63a6e0"></path></svg></button></div></div>`);
      });
      _push(`<!--]--></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dashboard/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CdJvcUDn.mjs.map
