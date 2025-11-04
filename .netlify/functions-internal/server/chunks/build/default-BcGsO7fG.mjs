import { defineComponent, resolveComponent, mergeProps, ref, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderClass, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { _ as __nuxt_component_0 } from './nuxt-link-DUaX8VlB.mjs';
import { a as useRoute } from './server.mjs';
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

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SideBox",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const isOpen = ref(false);
    const menuItems = [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-6 h-6"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8v-10h-8v10zm0-18v6h8V3h-8z"/></svg>`
      },
      {
        label: "Customer",
        path: "/customer",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16" class="w-6 h-6"><path d="M8 7C9.65685 7 11 5.65685 11 4C11 2.34315 9.65685 1 8 1C6.34315 1 5 2.34315 5 4C5 5.65685 6.34315 7 8 7Z"/><path d="M14 12C14 10.3431 12.6569 9 11 9H5C3.34315 9 2 10.3431 2 12V15H14V12Z"/></svg>`
      },
      {
        label: "Add Bill",
        path: "/add-bill",
        icon: `<svg  viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6"><path d="M4 12H20M12 4V20" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      },
      {
        label: "Bill List",
        path: "/bill-list",
        icon: ""
      }
    ];
    const isActive = (path) => {
      return route.path.startsWith(path);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<!--[--><button class="${ssrRenderClass([[
        unref(isOpen) ? `hidden transition-transform duration-300 -translate-x-full md:translate-x-0` : "  translate-x-0 transition-transform duration-300"
      ], "md:hidden fixed top-4 left-4 z-[60] bg-[#F5E9D9] p-2 rounded-lg shadow"])}"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path></svg></button><aside class="${ssrRenderClass([unref(isOpen) ? "translate-x-0" : "-translate-x-full md:translate-x-0", "fixed top-0 left-0 h-screen w-64 bg-[#F5E9D9] shadow-xl shadow-black/75 px-2 py-4 flex flex-col rounded-r-2xl transition-transform duration-300 z-50 md:translate-x-0"])}"><h1 class="font-bold text-2xl flex justify-center mt-3">PROJECT BILLS</h1><nav class="flex flex-col space-x-3 mt-24 pl-4"><!--[-->`);
      ssrRenderList(menuItems, (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.path,
          to: item.path,
          class: ["flex items-center gap-6 py-4 pl-10", {
            "bg-[rgba(81,155,221,0.76)] text-white rounded-md": isActive(item.path)
          }],
          onClick: ($event) => isOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span${_scopeId}>${(item.icon || `<svg class='w-6 h-6' fill='none' xmlns='http://www.w3.org/2000/svg'></svg>`) ?? ""}</span><span class="text-right"${_scopeId}>${ssrInterpolate(item.label)}</span>`);
            } else {
              return [
                createVNode("span", {
                  innerHTML: item.icon || `<svg class='w-6 h-6' fill='none' xmlns='http://www.w3.org/2000/svg'></svg>`
                }, null, 8, ["innerHTML"]),
                createVNode("span", { class: "text-right" }, toDisplayString(item.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav></aside>`);
      if (unref(isOpen)) {
        _push(`<div class="fixed inset-0 bg-black/40 z-40 md:hidden"></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/SideBox.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const SideBox = Object.assign(_sfc_main$1, { __name: "CommonSideBox" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppHeader = resolveComponent("AppHeader");
      const _component_AppFooter = resolveComponent("AppFooter");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen bg-[#F5E9D9]" }, _attrs))}>`);
      _push(ssrRenderComponent(SideBox, null, null, _parent));
      _push(`<div class="flex-1 flex flex-col ml-0 md:ml-64 mt-6 md:mt-4">`);
      _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
      _push(`<main class="flex-1 p-6">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main>`);
      _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-BcGsO7fG.mjs.map
