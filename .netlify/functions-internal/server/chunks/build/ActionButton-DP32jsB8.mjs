import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ActionButton",
  __ssrInlineRender: true,
  props: {
    label: {},
    variant: {},
    icon: {}
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        class: [
          "flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all duration-200",
          __props.variant === "edit" ? "bg-[#519BDD] text-white hover:bg-[#4281b7] px-16" : __props.variant === "cancel" ? "bg-[#E7EAEE] text-[#64748B] hover:bg-[#cfd2d7]" : __props.variant === "delete" ? "bg-[#FF0105] text-white hover:bg-[#e0090c] md:px-8" : __props.variant === "add" ? "bg-[#519BDD] px-6 py-1.5 rounded-md text-white" : "bg-gray-200 text-black"
        ]
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "icon", {}, null, _push, _parent);
      _push(`<span>${ssrInterpolate(__props.label)}</span></button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/base/ActionButton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ActionButton = Object.assign(_sfc_main, { __name: "BaseActionButton" });

export { ActionButton as A };
//# sourceMappingURL=ActionButton-DP32jsB8.mjs.map
