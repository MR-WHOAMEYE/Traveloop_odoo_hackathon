import * as React from "react"
import { Camera, MapPin, User, AtSign, Loader2, Check } from "lucide-react"

import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { Button } from "@/src/components/ui/button"
import { AvatarUploader } from "@/src/components/ui/avatar-uploader"
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"

export interface ProfileData {
  name: string;
  email: string;
  location: string;
  bio: string;
  photo: string | null;
}

interface ProfileHeroProps {
  profile: ProfileData;
  isEditing: boolean;
  onSave: (data: Partial<ProfileData>) => Promise<void>;
  onCancelEdit: () => void;
}

export function ProfileHero({ profile, isEditing, onSave, onCancelEdit }: ProfileHeroProps) {
  const [photo, setPhoto] = React.useState<string | null>(profile.photo);
  const [name, setName] = React.useState(profile.name);
  const [email, setEmail] = React.useState(profile.email);
  const [location, setLocation] = React.useState(profile.location);
  const [bio, setBio] = React.useState(profile.bio);

  const [isSaving, setIsSaving] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

  const handleUpload = async (file: File) => {
    // Generate object URL for preview
    const url = URL.createObjectURL(file);
    setPhoto(url);
    // Pretend to upload and save
    await new Promise(r => setTimeout(r, 1000));
    return { success: true };
  };

  const handleSave = async () => {
    setIsSaving(true);
    await onSave({ name, email, location, bio, photo });
    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="bg-bg-secondary rounded-2xl p-6 border border-border-subtle flex flex-col items-center text-center">
      
      <AvatarUploader onUpload={handleUpload} aspect={1} maxSizeMB={5}>
        <Avatar className="relative w-20 h-20 md:w-24 md:h-24 cursor-pointer transition-opacity">
          <AvatarImage src={photo || ''} alt="Profile photo" className="object-cover" />
          <AvatarFallback className="bg-accent-primary text-white text-xl md:text-2xl font-bold uppercase">
            {name.substring(0, 2) || "SC"}
          </AvatarFallback>
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 hover:opacity-100 transition-opacity">
            <Camera className="text-white w-6 h-6" />
          </div>
        </Avatar>
      </AvatarUploader>

      <div className="mt-4 w-full max-w-sm mx-auto space-y-3">
        {!isEditing ? (
          <>
            <h2 className="text-2xl font-bold text-text-primary">{name}</h2>
            <p className="text-sm text-text-secondary">{email}</p>
            {location && (
              <p className="flex items-center justify-center gap-1.5 text-sm text-text-muted">
                <MapPin className="w-4 h-4" />
                {location}
              </p>
            )}
            {bio && <p className="text-sm text-text-secondary mt-2 max-w-[280px] mx-auto">{bio}</p>}
          </>
        ) : (
          <div className="space-y-3 mt-4 text-left">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <Input value={name} onChange={(e) => setName(e.target.value)} className="pl-9" placeholder="Name" />
            </div>
            <div className="relative">
              <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <Input value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" placeholder="Email" type="email" />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <Input value={location} onChange={(e) => setLocation(e.target.value)} className="pl-9" placeholder="Location" />
            </div>
            <Textarea 
              value={bio} 
              onChange={(e) => setBio(e.target.value.substring(0, 160))} 
              placeholder="Bio" 
              className="min-h-[80px]"
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" size="sm" onClick={onCancelEdit} disabled={isSaving}>Cancel</Button>
              <Button size="sm" onClick={handleSave} disabled={isSaving || !name.trim()} className="bg-accent-primary text-[#1E1B4B] hover:bg-accent-primary/90 w-24">
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : showSuccess ? <Check className="w-4 h-4" /> : "Save"}
              </Button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
