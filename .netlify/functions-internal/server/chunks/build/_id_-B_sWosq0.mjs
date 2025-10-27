import { defineComponent, mergeProps, ref, unref, isRef, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderDynamicModel, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList } from 'vue/server-renderer';
import VueDatePicker from '@vuepic/vue-datepicker';
import { a as useRoute, b as useRouter, _ as _export_sfc } from './server.mjs';
import { A as ActionButton } from './ActionButton-DP32jsB8.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "Buttonback",
  __ssrInlineRender: true,
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({ class: "flex items-center rounded transition" }, _attrs))}><svg width="45" height="45" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M5 12L11 6M5 12L11 18" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/Buttonback.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const Buttonback = Object.assign(_sfc_main$7, { __name: "BaseButtonback" });
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "BaseInput",
  __ssrInlineRender: true,
  props: {
    modelValue: { type: String, default: "" },
    label: { type: String, default: "" },
    id: { type: String, default: "" },
    type: { type: String, default: "text" },
    placeholder: { type: String, default: "" },
    maxLength: { type: Number },
    min: { type: Number },
    showCounter: { type: Boolean, default: false },
    error: { type: String, default: "" }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const internalValue = ref(props.modelValue);
    const error = ref("");
    watch(internalValue, (val) => emit("update:modelValue", val));
    watch(
      () => props.modelValue,
      (val) => internalValue.value = val
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col w-full" }, _attrs))}>`);
      if (__props.label) {
        _push(`<label${ssrRenderAttr("for", __props.id)} class="mb-1 text-lg font-medium">${ssrInterpolate(__props.label)}</label>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<input${ssrRenderAttr("id", __props.id)}${ssrRenderAttr("type", __props.type)}${ssrRenderDynamicModel(__props.type, unref(internalValue), null)}${ssrRenderAttr("placeholder", __props.placeholder)} class="${ssrRenderClass([[unref(error) ? "border-[#F68080D1]  focus:ring-red-300 focus:outline-none" : ""], "border p-2 rounded border-[#00000059]"])}"${ssrRenderAttr("maxlength", __props.maxLength)}${ssrRenderAttr("min", __props.min)}><div class="flex justify-between"><p class="${ssrRenderClass([unref(error) ? "text-[#F68080D1] opacity-100" : "opacity-0", "text-xs min-h-[1.25rem] transition-all duration-200"])}">${ssrInterpolate(unref(error) || " ")}</p>`);
      if (__props.showCounter) {
        _push(`<p class="text-xs text-[#64748B] text-end mt-1">${ssrInterpolate(unref(internalValue).length)}/${ssrInterpolate(__props.maxLength)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseInput.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const BaseInput = Object.assign(_sfc_main$6, { __name: "BaseInput" });
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "BaseSelect",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    label: {},
    id: {},
    options: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const internalValue = ref(props.modelValue || "");
    watch(internalValue, (val) => emit("update:modelValue", val));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col mb-4" }, _attrs))}>`);
      if (__props.label) {
        _push(`<label${ssrRenderAttr("for", __props.id)} class="mb-1 text-lg">${ssrInterpolate(__props.label)}</label>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<select${ssrRenderAttr("id", __props.id)} class="border border-gray-400 rounded-md p-2 text-[#64748B]"><option disabled value=""${ssrIncludeBooleanAttr(Array.isArray(unref(internalValue)) ? ssrLooseContain(unref(internalValue), "") : ssrLooseEqual(unref(internalValue), "")) ? " selected" : ""}>${ssrInterpolate(__props.placeholder)}</option><!--[-->`);
      ssrRenderList(__props.options, (option) => {
        _push(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(internalValue)) ? ssrLooseContain(unref(internalValue), option.value) : ssrLooseEqual(unref(internalValue), option.value)) ? " selected" : ""}>${ssrInterpolate(option.label)}</option>`);
      });
      _push(`<!--]--></select></div>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseSelect.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const BaseSelect = Object.assign(_sfc_main$5, { __name: "BaseSelect" });
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "BaseTextarea",
  __ssrInlineRender: true,
  props: {
    modelValue: String,
    label: String,
    id: String,
    placeholder: String,
    rows: { type: Number, default: 4 }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const internalValue = ref(props.modelValue || "");
    watch(internalValue, (val) => emit("update:modelValue", val));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col mt-2" }, _attrs))}>`);
      if (__props.label) {
        _push(`<label${ssrRenderAttr("for", __props.id)} class="mb-1 text-lg">${ssrInterpolate(__props.label)}</label>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<textarea${ssrRenderAttr("id", __props.id)}${ssrRenderAttr("rows", __props.rows)}${ssrRenderAttr("placeholder", __props.placeholder)} class="border p-2 rounded border-[#00000059]">${ssrInterpolate(unref(internalValue))}</textarea></div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/BaseTextarea.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const BaseTextarea = Object.assign(_sfc_main$4, { __name: "BaseTextarea" });
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "DatePicker",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    placeholder: {},
    format: {},
    enableTime: { type: Boolean },
    customClass: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const innerValue = ref(props.modelValue);
    watch(innerValue, (val) => {
      emit("update:modelValue", val);
    });
    watch(
      () => props.modelValue,
      (val) => {
        innerValue.value = val;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative w-full" }, _attrs))} data-v-bd63c928>`);
      _push(ssrRenderComponent(unref(VueDatePicker), {
        modelValue: unref(innerValue),
        "onUpdate:modelValue": ($event) => isRef(innerValue) ? innerValue.value = $event : null,
        format: __props.format,
        placeholder: __props.placeholder,
        "enable-time-picker": __props.enableTime,
        class: __props.customClass,
        teleport: false,
        inputClass: "custom-datepicker-input border border-gray-300 rounded-lg px-3 py-2 w-full text-gray-100 focus:ring-2 focus:ring-orange-400"
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/DatePicker.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const DatePicker = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$3, [["__scopeId", "data-v-bd63c928"]]), { __name: "CommonDatePicker" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "PaymentDropdown",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    options: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const isOpen = ref(false);
    const selected = ref(props.modelValue);
    watch(
      () => props.modelValue,
      (val) => selected.value = val
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative w-full rounded-md shadow-md cursor-pointer" }, _attrs))}><button class="flex items-center justify-between w-full h-[40.8px] border p-2 border-[#00000059] rounded-md"><div class="flex items-center gap-2 pl-1 flex-1">`);
      if (unref(selected)) {
        _push(`<img${ssrRenderAttr("src", unref(selected).iconUrl)} alt="Payment Icon" class="w-7 h-7">`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span class="font-normal tracking-wide text-base text-[#64748B]">${ssrInterpolate(unref(selected) ? unref(selected).label : "--Select Payment--")}</span></div><div class="flex items-center justify-center h-full w-13 rounded-md"><svg class="${ssrRenderClass([unref(isOpen) ? "rotate-180" : "", "w-4 h-4 text-black transition-transform duration-300"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg></div></button>`);
      if (unref(isOpen)) {
        _push(`<div class="absolute z-10 w-80 bg-white border border-gray-300 rounded-b-lg overflow-hidden"><!--[-->`);
        ssrRenderList(__props.options, (option) => {
          _push(`<div class="flex items-center gap-4 p-3 hover:bg-gray-100 transition-colors"><img${ssrRenderAttr("src", option.iconUrl)} alt="Option Icon" class="w-7 h-7"><span class="text-gray-800 font-normal">${ssrInterpolate(option.label)}</span></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/PaymentDropdown.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const PaymentDropdown = Object.assign(_sfc_main$2, { __name: "UiPaymentDropdown" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Form-Edit-Bill",
  __ssrInlineRender: true,
  emits: ["edit", "cancel", "delete"],
  setup(__props) {
    const title = ref("");
    const amount = ref("");
    const description = ref("");
    const customer = ref("");
    const selectedDate = ref(null);
    const selectedPayment = ref(null);
    const customers = [
      { label: "Customer 1", value: "customer1" },
      { label: "Customer 2", value: "customer2" },
      { label: "Customer 3", value: "customer3" }
    ];
    const paymentOptions = [
      { id: 1, label: "QR Payment", iconUrl: "/imgPayment.png" },
      { id: 2, label: "Master Card", iconUrl: "/MasterCard.png" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full max-w-2xl bg-[#F4EFEF] mx-auto p-6 rounded-lg shadow-2xl shadow-[#00000040]" }, _attrs))}><h1 class="text-2xl font-bold mb-2">Edit Bill</h1><hr class="border-[#0000003B] mb-2">`);
      _push(ssrRenderComponent(BaseInput, {
        modelValue: unref(title),
        "onUpdate:modelValue": ($event) => isRef(title) ? title.value = $event : null,
        label: "Title",
        placeholder: "Placeholder ItemName",
        maxLength: 30,
        showCounter: true
      }, null, _parent));
      _push(`<label class="mt-4 text-lg">Details</label><hr class="border-[#0000003B] mt-1"><div class="mt-6 flex w-full gap-6 pr-6"><div class="w-1/3">`);
      _push(ssrRenderComponent(BaseInput, {
        modelValue: unref(amount),
        "onUpdate:modelValue": ($event) => isRef(amount) ? amount.value = $event : null,
        label: "Amount",
        placeholder: "Amount",
        min: 0,
        type: "number"
      }, null, _parent));
      _push(`<div class="flex flex-col"><label for="date" class="text-lg">Date</label>`);
      _push(ssrRenderComponent(DatePicker, {
        modelValue: unref(selectedDate),
        "onUpdate:modelValue": ($event) => isRef(selectedDate) ? selectedDate.value = $event : null,
        "enable-time": true,
        placeholder: "Enter Date"
      }, null, _parent));
      _push(`</div></div><div class="flex-1 flex flex-col justify-between"><div>`);
      _push(ssrRenderComponent(BaseSelect, {
        modelValue: unref(customer),
        "onUpdate:modelValue": ($event) => isRef(customer) ? customer.value = $event : null,
        label: "Customer",
        options: customers,
        placeholder: "Select Customer"
      }, null, _parent));
      _push(`</div><div class="flex flex-col"><label for="payment" class="text-lg">Payment</label>`);
      _push(ssrRenderComponent(PaymentDropdown, {
        modelValue: unref(selectedPayment),
        "onUpdate:modelValue": ($event) => isRef(selectedPayment) ? selectedPayment.value = $event : null,
        options: paymentOptions
      }, null, _parent));
      _push(`</div></div></div><div class="mt-6">`);
      _push(ssrRenderComponent(BaseTextarea, {
        modelValue: unref(description),
        "onUpdate:modelValue": ($event) => isRef(description) ? description.value = $event : null,
        label: "Description",
        placeholder: "Enter Details"
      }, null, _parent));
      _push(`</div><div class="flex justify-between mt-6">`);
      _push(ssrRenderComponent(ActionButton, {
        label: "Delete",
        variant: "delete",
        onClick: ($event) => _ctx.$emit("delete")
      }, null, _parent));
      _push(`<div class="flex gap-4">`);
      _push(ssrRenderComponent(ActionButton, {
        label: "Cancel",
        variant: "cancel",
        onClick: ($event) => _ctx.$emit("cancel")
      }, null, _parent));
      _push(ssrRenderComponent(ActionButton, {
        label: "Edit",
        variant: "edit",
        onClick: ($event) => _ctx.$emit("edit")
      }, null, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Form/Form-Edit-Bill.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const FormEditBill = Object.assign(_sfc_main$1, { __name: "FormEditBill" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    route.params.id;
    const goToDashboard = () => {
      router.push("/dashboard");
    };
    const editbill = () => {
      console.log("edit");
    };
    const deletebill = () => {
      console.log("delete");
    };
    const cancelbill = () => {
      console.log("cancel");
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-[rgb(245,233,217)]" }, _attrs))}><div class="flex-1">`);
      _push(ssrRenderComponent(Buttonback, { onClick: goToDashboard }, null, _parent));
      _push(ssrRenderComponent(FormEditBill, {
        onEdit: editbill,
        onCancel: cancelbill,
        onDelete: deletebill
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dashboard/editBill/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-B_sWosq0.mjs.map
