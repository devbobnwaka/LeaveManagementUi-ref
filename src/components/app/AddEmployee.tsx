import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import type { ErrorMap } from "@/types/error";
import { apiService } from "@/api/apiService";

const AddEmployee = () => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<ErrorMap>({});
  const [open, setOpen] = useState(false);

  const [departments, setDepartments] = useState<
    { id: number; name: string }[]
  >([]);
  const [positions, setPositions] = useState<{ id: number; title: string }[]>(
    []
  );
  const [supervisors, setSupervisors] = useState<
    { id: number; first_name: string; last_name: string }[]
  >([]);

  // Fetch options on mount
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [deptRes, posRes, supRes] = await Promise.all([
          apiService.read("/departments/"),
          apiService.read("/positions/"),
          apiService.read("/staff/"), // or a filtered endpoint for supervisors
        ]);
        setDepartments(deptRes.data);
        setPositions(posRes.data);
        setSupervisors(supRes.data);
      } catch (err) {
        console.error("Failed to load options", err);
      }
    };
    fetchOptions();
  }, []);

  const resetForm = (form: HTMLFormElement) => form.reset();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const newErrors: ErrorMap = {};
    if (!data.first_name) newErrors.first_name = "First name is required";
    if (!data.last_name) newErrors.last_name = "Last name is required";
    if (!data.email) newErrors.email = "Email is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      await apiService.create("/employees/", {
        first_name: data.first_name,
        middle_name: data.middle_name || null,
        last_name: data.last_name,
        email: data.email,
        id_card_no: data.id_card_no || null,
        hire_date: data.hire_date || null,
        confirmation_date: data.confirmation_date || null,
        is_active: data.is_active === "on" ? true : false,
        department_id: data.department_id || null,
        position_id: data.position_id || null,
        supervisor_id: data.supervisor_id || null,
      });

      resetForm(form);
      setOpen(false);
      toast.success(
        `${data.first_name} ${data.last_name} has been created successfully!`
      );
    } catch (error: any) {
      console.error("Error creating employee:", error);
      if (error.status === 403) {
        setErrors({
          form: "You do not have permission to create an employee.",
        });
        toast.error("Permission denied.");
      } else if (error.status === 400) {
        const message =
          error.response?.data?.email?.[0] || "Invalid data provided.";
        setErrors({ form: message });
        toast.error(message);
      } else {
        setErrors({ form: "An unexpected error occurred." });
        toast.error("An unexpected error occurred.");
      }
    }

    setLoading(false);
  };

  return (
    <Dialog modal open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus className="mr-1 w-4 h-4" /> Add Employee
        </Button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-[700px]"
        onInteractOutside={(e) => {
          e.preventDefault();
        }}
      >
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Employee</DialogTitle>
            <DialogDescription>
              {/* Fill in leave type details and submit. */}
            </DialogDescription>
          </DialogHeader>

          {errors.form && <p className="text-red-500 text-xs">{errors.form}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="space-y-4">
              <div className="grid gap-3">
                <Label htmlFor="first_name">First Name</Label>
                <Input
                  id="first_name"
                  name="first_name"
                  className={errors.first_name ? "border-red-500" : ""}
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="middle_name">Middle Name</Label>
                <Input id="middle_name" name="middle_name" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="last_name">Last Name</Label>
                <Input
                  id="last_name"
                  name="last_name"
                  className={errors.last_name ? "border-red-500" : ""}
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="id_card_no">ID Card Number</Label>
                <Input id="id_card_no" name="id_card_no" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  className={errors.email ? "border-red-500" : ""}
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="is_active"
                  name="is_active"
                  type="checkbox"
                  defaultChecked
                />
                <Label htmlFor="is_active">Active</Label>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid gap-3">
                <Label htmlFor="position_id">Position</Label>
                <select
                  name="position_id"
                  id="position_id"
                  className="border p-2 rounded-md"
                >
                  <option value="">Select Position</option>
                  {positions.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="department_id">Department</Label>
                <select
                  name="department_id"
                  id="department_id"
                  className="border p-2 rounded-md"
                >
                  <option value="">Select Department</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="supervisor_id">Supervisor</Label>
                <select
                  name="supervisor_id"
                  id="supervisor_id"
                  className="border p-2 rounded-md"
                >
                  <option value="">Select Supervisor</option>
                  {supervisors.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.first_name} {s.last_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="hire_date">Hire Date</Label>
                <Input id="hire_date" name="hire_date" type="date" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="confirmation_date">Confirmation Date</Label>
                <Input
                  id="confirmation_date"
                  name="confirmation_date"
                  type="date"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Spinner /> Submitting...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddEmployee;
