import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Package, Plus, Edit2, Trash2, LogOut, Save, X, 
  ExternalLink, Eye, EyeOff 
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  weight: string;
  payment_link: string | null;
  image_url: string | null;
  is_active: boolean;
  display_order: number;
}

const Admin = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    weight: "",
    payment_link: "",
    image_url: "",
    is_active: true,
  });
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthAndFetchProducts();
  }, []);

  const checkAuthAndFetchProducts = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate('/admin/login');
      return;
    }

    // Check if user is admin
    const { data: roles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', session.user.id)
      .eq('role', 'admin')
      .maybeSingle();

    if (!roles) {
      toast.error("Access denied");
      await supabase.auth.signOut();
      navigate('/admin/login');
      return;
    }

    fetchProducts();
  };

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      toast.error("Failed to load products");
      return;
    }

    setProducts(data || []);
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate('/admin/login');
  };

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.weight) {
      toast.error("Please fill in all required fields");
      return;
    }

    const { error } = await supabase.from('products').insert({
      name: newProduct.name,
      description: newProduct.description || null,
      price: parseFloat(newProduct.price),
      weight: newProduct.weight,
      payment_link: newProduct.payment_link || null,
      image_url: newProduct.image_url || null,
      is_active: newProduct.is_active,
      display_order: products.length + 1,
    });

    if (error) {
      toast.error("Failed to add product");
      return;
    }

    toast.success("Product added successfully");
    setIsAddingProduct(false);
    setNewProduct({
      name: "",
      description: "",
      price: "",
      weight: "",
      payment_link: "",
      image_url: "",
      is_active: true,
    });
    fetchProducts();
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;

    const { error } = await supabase
      .from('products')
      .update({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
        weight: editingProduct.weight,
        payment_link: editingProduct.payment_link,
        image_url: editingProduct.image_url,
        is_active: editingProduct.is_active,
      })
      .eq('id', editingProduct.id);

    if (error) {
      toast.error("Failed to update product");
      return;
    }

    toast.success("Product updated successfully");
    setEditingProduct(null);
    fetchProducts();
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const { error } = await supabase.from('products').delete().eq('id', id);

    if (error) {
      toast.error("Failed to delete product");
      return;
    }

    toast.success("Product deleted");
    fetchProducts();
  };

  const toggleProductStatus = async (product: Product) => {
    const { error } = await supabase
      .from('products')
      .update({ is_active: !product.is_active })
      .eq('id', product.id);

    if (error) {
      toast.error("Failed to update product status");
      return;
    }

    fetchProducts();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-3xl">🐝</span>
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container-custom px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xl">🐝</span>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                Admin Dashboard
              </h1>
              <p className="text-xs text-muted-foreground">Ishanvi Honey</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="/" 
              target="_blank"
              className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
            >
              View Site <ExternalLink className="w-3 h-3" />
            </a>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom px-4 py-8">
        {/* Products Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Package className="w-6 h-6 text-primary" />
              <h2 className="font-display text-2xl font-bold text-foreground">
                Products
              </h2>
              <span className="bg-muted px-2 py-1 rounded-full text-xs text-muted-foreground">
                {products.length} items
              </span>
            </div>
            <Button onClick={() => setIsAddingProduct(true)} className="btn-honey">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>

          {/* Add Product Form */}
          {isAddingProduct && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl shadow-card p-6 mb-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold">Add New Product</h3>
                <button onClick={() => setIsAddingProduct(false)}>
                  <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Name *</label>
                  <Input
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="Multiflora Honey"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Weight *</label>
                  <Input
                    value={newProduct.weight}
                    onChange={(e) => setNewProduct({ ...newProduct, weight: e.target.value })}
                    placeholder="500g"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Price (₹) *</label>
                  <Input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="399"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Payment Link</label>
                  <Input
                    value={newProduct.payment_link}
                    onChange={(e) => setNewProduct({ ...newProduct, payment_link: e.target.value })}
                    placeholder="https://razorpay.me/..."
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium mb-1 block">Description</label>
                  <Textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    placeholder="Product description..."
                    rows={2}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Image URL</label>
                  <Input
                    value={newProduct.image_url}
                    onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={newProduct.is_active}
                    onCheckedChange={(checked) => setNewProduct({ ...newProduct, is_active: checked })}
                  />
                  <label className="text-sm">Active (visible on site)</label>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setIsAddingProduct(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddProduct} className="btn-honey">
                  <Save className="w-4 h-4 mr-2" />
                  Save Product
                </Button>
              </div>
            </motion.div>
          )}

          {/* Products List */}
          <div className="space-y-4">
            {products.map((product) => (
              <motion.div
                key={product.id}
                layout
                className="bg-card rounded-2xl shadow-card p-4 md:p-6"
              >
                {editingProduct?.id === product.id ? (
                  // Edit Mode
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">Name</label>
                        <Input
                          value={editingProduct.name}
                          onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Weight</label>
                        <Input
                          value={editingProduct.weight}
                          onChange={(e) => setEditingProduct({ ...editingProduct, weight: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Price (₹)</label>
                        <Input
                          type="number"
                          value={editingProduct.price}
                          onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Payment Link</label>
                        <Input
                          value={editingProduct.payment_link || ""}
                          onChange={(e) => setEditingProduct({ ...editingProduct, payment_link: e.target.value })}
                          placeholder="https://razorpay.me/..."
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium mb-1 block">Description</label>
                        <Textarea
                          value={editingProduct.description || ""}
                          onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                          rows={2}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Image URL</label>
                        <Input
                          value={editingProduct.image_url || ""}
                          onChange={(e) => setEditingProduct({ ...editingProduct, image_url: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setEditingProduct(null)}>
                        Cancel
                      </Button>
                      <Button onClick={handleUpdateProduct} className="btn-honey">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-300 to-amber-500 rounded-xl flex items-center justify-center shrink-0">
                      <span className="text-2xl">🍯</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display text-lg font-semibold text-foreground truncate">
                          {product.name}
                        </h3>
                        {!product.is_active && (
                          <span className="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full">
                            Hidden
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                        {product.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="font-bold text-primary">₹{product.price}</span>
                        <span className="text-muted-foreground">{product.weight}</span>
                        {product.payment_link && (
                          <a
                            href={product.payment_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline flex items-center gap-1"
                          >
                            Payment Link <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleProductStatus(product)}
                        className={`p-2 rounded-lg transition-colors ${
                          product.is_active 
                            ? "bg-trust/10 text-trust hover:bg-trust/20" 
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                        title={product.is_active ? "Hide product" : "Show product"}
                      >
                        {product.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => setEditingProduct(product)}
                        className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-12 bg-card rounded-2xl">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No products yet. Add your first product!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
