-- ============================================
-- Supabase Storage Bucket for Project Thumbnails
-- Run this in Supabase SQL Editor
-- ============================================

-- Create the storage bucket
insert into storage.buckets (id, name, public)
values ('project-thumbnails', 'project-thumbnails', true)
on conflict (id) do nothing;

-- ============================================
-- Storage RLS Policies
-- ============================================

-- Allow public read access to all files
create policy "Public read access for project thumbnails"
on storage.objects for select
using (bucket_id = 'project-thumbnails');

-- Allow authenticated users to upload files to their own folder
create policy "Users can upload their own thumbnails"
on storage.objects for insert
with check (
  bucket_id = 'project-thumbnails'
  and auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to update their own files
create policy "Users can update their own thumbnails"
on storage.objects for update
using (
  bucket_id = 'project-thumbnails'
  and auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to delete their own files
create policy "Users can delete their own thumbnails"
on storage.objects for delete
using (
  bucket_id = 'project-thumbnails'
  and auth.uid()::text = (storage.foldername(name))[1]
);
