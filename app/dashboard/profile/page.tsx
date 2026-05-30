"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import DashboardShell from "@/app/_components/layout/DashboardShell";
import SettingsCard from "@/app/_components/ui/SettingsCard";
import AvatarUpload from "@/app/_components/ui/AvatarUpload";
import Toast from "@/app/_components/ui/Toast";

export default function ProfilePage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [user, setUser] = useState<any>(null);
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setDisplayName(data.user?.user_metadata?.displayName || "");
      setAvatarUrl(data.user?.user_metadata?.avatarUrl || null);
    }
    load();
  }, []);

  async function saveProfile() {
    await supabase.auth.updateUser({
      data: { displayName, avatarUrl },
    });
    setToast("Profile updated");
  }

  async function uploadAvatar(file: File) {
    const filePath = `avatars/${user.id}-${Date.now()}.jpg`;

    const { data, error } = await supabase.storage
      .from("avatars")
      .upload(filePath, file);

    if (!error) {
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/avatars/${filePath}`;
      setAvatarUrl(url);
    }
  }

  return (
    <DashboardShell>
      <h1 className="text-2xl font-semibold mb-6">Profile settings</h1>

      <SettingsCard title="Avatar">
        <AvatarUpload avatarUrl={avatarUrl} onUpload={uploadAvatar} />
      </SettingsCard>

      <SettingsCard title="Display name">
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />
        <button
          onClick={saveProfile}
          className="mt-4 bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-900"
        >
          Save changes
        </button>
      </SettingsCard>

      {toast && <Toast message={toast} />}
    </DashboardShell>
  );
}
