
export default defineNuxtRouteMiddleware((to, from) => {
  return;
  const routerUnneedAuth = [
    "login",
    "register",
  ];
  const token = useCookie("token").value;
  if (!routerUnneedAuth.includes(to.name as string)) {
    if (!token) {
      return navigateTo("/login");
    }
  }
  // const routerUnneedAuth = [
  //   "login",
  //   "register",
  // ];
  // const token = useCookie("token").value;
  // if (!routerUnneedAuth.includes(to.name as string)) {
  //   if (!token) {
  //     return navigateTo("/login");
  //   }
  // }
});
// ปิดไว้ถ้ายังไม่มี api token กับ user