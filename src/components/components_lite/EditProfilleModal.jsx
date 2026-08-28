import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { setUser } from "@/redux/authSlice";

const EditProfilleModal = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const { user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    file: null,
  });

  // Input change handler
  const changeEventHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // File change handler
  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setInput((prev) => ({
        ...prev,
        file,
      }));
    }
  };

  // Submit handler
 const onSubmitChange = async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("fullName", input.fullName);
  formData.append("email", input.email);
  formData.append("phoneNumber", input.phoneNumber);
  formData.append("bio", input.bio);
  formData.append("skills", input.skills);

  if (input.file) {
    formData.append("file", input.file);
  }

  try {
    setLoading(true);

    const res = await axios.post(
      `${USER_API_ENDPOINT}/profile/update`,
      formData,
      {
        withCredentials: true,
      }
    );

    if (res.data.success) {
      dispatch(setUser(res.data.user));
      toast.success(res.data.message);
      setOpen(false);
    }
  } catch (error) {
    console.log(error);
    toast.error(
      error.response?.data?.message || "Profile update failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Edit Profile
          </DialogTitle>

          <DialogDescription>
            Update your profile information and resume.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={onSubmitChange}
          className="space-y-4"
        >
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName">
              Full Name
            </Label>

            <Input
              id="fullName"
              type="text"
              name="fullName"
              value={input.fullName}
              onChange={changeEventHandler}
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email
            </Label>

            <Input
              id="email"
              type="email"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
              placeholder="Enter your email"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phoneNumber">
              Phone Number
            </Label>

            <Input
              id="phoneNumber"
              type="tel"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandler}
              placeholder="Enter your phone number"
            />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio">
              Bio
            </Label>

            <Textarea
              id="bio"
              name="bio"
              value={input.bio}
              onChange={changeEventHandler}
              placeholder="Tell us something about yourself..."
              className="min-h-[100px] resize-none"
            />
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label htmlFor="skills">
              Skills
            </Label>

            <Input
              id="skills"
              type="text"
              name="skills"
              value={input.skills}
              onChange={changeEventHandler}
              placeholder="React, Node.js, MongoDB..."
            />

            <p className="text-xs text-gray-500">
              Separate multiple skills with commas.
            </p>
          </div>

          {/* Resume */}
          <div className="space-y-2">
            <Label htmlFor="file">
              Resume
            </Label>

            <Input
              id="file"
              type="file"
              name="file"
              accept="application/pdf"
              onChange={fileChangeHandler}
              className="cursor-pointer"
            />

            <p className="text-xs text-gray-500">
              Only PDF files are allowed.
            </p>

            {input.file && (
              <p className="text-sm text-green-600">
                Selected: {input.file.name}
              </p>
            )}
          </div>

          {/* Buttons */}
          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={loading}
              className="bg-[#6A38C2] text-white hover:bg-[#5a2fa8]"
            >
              {loading ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfilleModal;

