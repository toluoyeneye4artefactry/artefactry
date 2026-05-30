import { createClient } from '@/utils/supabase/server';

// Fetch a single product by slug
export async function getProductBySlug(slug: string) {
  // Next.js 16: createClient() is now async
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('v_artefact_products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error loading product:', error);
    return null;
  }

  return data;
}

// Fetch the full catalogue
export async function getCatalogue() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('v_artefact_products')
    .select('*')
    .order('title', { ascending: true });

  if (error) {
    console.error('Error loading catalogue:', error);
    return [];
  }

  return data;
}
