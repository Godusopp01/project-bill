import { defineStore } from "pinia";
import axios from "axios";
import type { Bill, BillResponse, BillUpdateRequest } from "~/types/bill";
import type { Customer } from "~/types/customer";

export const useBillsStore = defineStore("Bills", {
  state: () => ({
    url: {
      bill_id: "https://apiv2.detectivedocs.xyz/bills/findOne/:id",
      bills_findAll: "https://apiv2.detectivedocs.xyz/bills/findOne/userId/:id",
      createBill: "https://apiv2.detectivedocs.xyz/bills/create",
      bill_edit: "https://apiv2.detectivedocs.xyz/bills/update/:id",
      Bill_delete: "https://apiv2.detectivedocs.xyz/bills/delete/:id",
      customer_by_id: "https://apiv2.detectivedocs.xyz/customers/:id",
      customers_by_user: "https://apiv2.detectivedocs.xyz/customers/user/:id",
    },
    currentBill: null as Bill | null,
    currentCustomer: null as Customer | null,
    customerList: [] as Customer[],
    isLoading: false,
    error: null as string | null,
    currentCustomerId: 0,
  }),
  actions: {
    async fetchBillById(id: number): Promise<Bill | null> {
      this.isLoading = true;
      this.error = null;
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");
        if (!token) throw new Error("ไม่มี Token");

        const res = await axios.get<{ data: Bill }>(
          this.url.bill_id.replace(":id", String(id)),
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const billData = res.data.data || res.data;

        if (res.status === 200 && billData) {
          this.currentBill = billData as Bill;

          if (this.currentBill.customer_id) {
            await this.fetchCustomerById(this.currentBill.customer_id);
          }
          return this.currentBill;
        }
        return null;
      } catch (error: any) {
        this.handleAuthError(error);
        this.error = "ไม่สามารถดึงข้อมูลบิลได้";
        console.error(error);
        return null;
      } finally {
        this.isLoading = false;
      }
    },
    async getAllBills(userId: number): Promise<BillResponse | null> {
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");

        if (!token)
          throw new Error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login");

        const url = this.url.bills_findAll.replace(":id", String(userId));

        const res = await axios.get<BillResponse>(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 200) {
          const data: BillResponse = res.data;
          return data;
        }
      } catch (error: any) {
        if (error.response?.status == 401) {
          console.error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login");
          window.open("/login", "_self");
        } else {
          console.error("เกิดข้อผิดพลาดในการโหลดข้อมูล", error);
        }
      }
      return null;
    },
    async createBill(data: {
      title: string;
      description: string;
      amount: number;
      status: string;
    }) {
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");

        if (!token)
          throw new Error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login");

        const res = await axios.post(`${this.url.createBill}`, data, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.status === 201 || res.status === 200) {
          console.log(" Bill created:", res.data);
          return res.data;
        }
      } catch (error: any) {
        if (error.response?.status === 401) {
          navigateTo("/login");
        }
        console.error(" Error creating bill:", error);
        return null;
      }
    },
    async updateBill(
      id: number,
      data: Partial<BillUpdateRequest>
    ): Promise<Bill | null> {
      this.isLoading = true;
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");
        if (!token) throw new Error("ไม่มี Token");

        const url = this.url.bill_edit.replace(":id", String(id));
        const res = await axios.patch<Bill>(url, data, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 200) {
          this.currentBill = { ...this.currentBill!, ...res.data };
          console.log("อัปเดตบิลสำเร็จ");
          return this.currentBill;
        }
        return null;
      } catch (error: any) {
        this.handleAuthError(error);
        this.error = "อัปเดตบิลไม่สำเร็จ";
        console.error(error);
        return null;
      } finally {
        this.isLoading = false;
      }
    },
    async Bill_Delete(id: number) {
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");

        if (!token)
          throw new Error("ไม่มีสิทธ์การเข้าถึง กำลังเปลี่ยนไปหน้า Login");
        const res = await axios.delete(
          this.url.Bill_delete.replace(":id", String(id)),
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (res.status === 200 || res.status === 201 || res.status === 204) {
          return true;
        } else {
          return false;
        }
      } catch (error: any) {
        if (error.response?.status === 401) {
          navigateTo("/login");
        }
        console.error(" ไม่สามารถลบบิลได้", error);
        return null;
      }
    },

    async fetchCustomerById(id: number): Promise<Customer | null> {
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");
        if (!token) throw new Error("ไม่มี Token");

        const res = await axios.get(
          this.url.customer_by_id.replace(":id", String(id)),
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.status === 200) {
          this.currentCustomer = res.data.data || res.data;
          return this.currentCustomer;
        }
        return null;
      } catch (error: any) {
        this.handleAuthError(error);
        console.error("ดึงข้อมูลลูกค้าไม่สำเร็จ", error);
        return null;
      }
    },

    async fetchCustomersByUser(userId: number): Promise<Customer[] | null> {
      this.isLoading = true;
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");
        if (!token) throw new Error("ไม่มี Token");

        const res = await axios.get(
          this.url.customers_by_user.replace(":id", String(userId)),
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.status === 200) {
          const data = res.data.data || res.data;
          this.customerList = Array.isArray(data) ? data : data.customers || [];
          return this.customerList;
        }
        return null;
      } catch (error: any) {
        this.handleAuthError(error);
        console.error("ดึงรายชื่อลูกค้าไม่สำเร็จ", error);
        return null;
      } finally {
        this.isLoading = false;
      }
    },

    async setStatusChecking(id: number, payload?: any): Promise<boolean> {
      this.isLoading = true;
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");
        if (!token) throw new Error("ไม่มี Token");

        const url = this.url.bill_edit.replace(":id", String(id));

        const dataToSend = payload
          ? { ...payload, status: "รอดำเนินการ" }
          : { status: "รอดำเนินการ" };

        const res = await axios.patch(url, dataToSend, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 200) {
          if (this.currentBill) {
            this.currentBill.status = "รอดำเนินการ";
            if (payload) {
              Object.assign(this.currentBill, payload);
            }
          }
          return true;
        }
        return false;
      } catch (error: any) {
        console.error("Checking error:", error.response?.data);
        this.handleAuthError(error);
        this.error = "ไม่สามารถบันทึกและเปลี่ยนสถานะได้";
        return false;
      } finally {
        this.isLoading = false;
      }
    },

    async setStatusRejected(id: number): Promise<boolean> {
      this.isLoading = true;
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");
        if (!token) throw new Error("ไม่มี Token");

        const url = this.url.bill_edit.replace(":id", String(id));

        const res = await axios.patch(
          url,
          { status: "ปฎิเสธ" },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.status === 200) {
          if (this.currentBill) {
            this.currentBill.status = "ปฎิเสธ";
          }
          console.log("ปฏิเสธบิลสำเร็จ");
          return true;
        }
        return false;
      } catch (error: any) {
        console.error("Reject error:", error.response?.data);
        this.handleAuthError(error);
        this.error = "ปฏิเสธบิลไม่สำเร็จ";
        return false;
      } finally {
        this.isLoading = false;
      }
    },
    async setStatusPassed(id: number): Promise<boolean> {
      this.isLoading = true;
      try {
        const token =
          localStorage.getItem("authToken") ||
          sessionStorage.getItem("authToken");
        if (!token) throw new Error("ไม่มี Token");

        const url = this.url.bill_edit.replace(":id", String(id));

        const res = await axios.patch(
          url,
          { status: "ผ่าน" },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.status === 200) {
          if (this.currentBill) {
            this.currentBill.status = "ผ่าน";
          }

          return true;
        }
        return false;
      } catch (error: any) {
        console.error("Passed error:", error.response?.data);
        this.handleAuthError(error);
        this.error = "บันทึกบิลไม่สำเร็จ";
        return false;
      } finally {
        this.isLoading = false;
      }
    },

    async changeCustomer(billId: number, newCustomerId: number) {
      const success = await this.updateBill(billId, {
        customer_id: newCustomerId,
      });
      if (success) {
        await this.fetchCustomerById(newCustomerId);
      }
      return success;
    },

    handleAuthError(error: any) {
      if (error.response?.status === 401) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        sessionStorage.removeItem("authToken");
        sessionStorage.removeItem("user");
        navigateTo("/login");
      }
    },
    resetCheckingData() {
      this.currentBill = null;
      this.currentCustomer = null;
      this.customerList = [];
      this.error = null;
    },
    setCurrentCustomerId(id: number) {
      this.currentCustomerId = id;
    },
  },
});
export type BillsStore = ReturnType<typeof useBillsStore>;
