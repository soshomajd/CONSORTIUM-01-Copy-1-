import { useEffect, useState, type FormEvent } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { Check, CheckCircle, ChevronRight, List, Plus, Trash2, X } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog"
import { Trigger as DialogTrigger } from "@radix-ui/react-dialog"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import listIcon from "@/assets/icons/product-list.svg"
import listActiveIcon from "@/assets/icons/product-list-selected.svg"
import { showProductActionNotice } from "./ProductActionNotice"
import { ProductCartControl } from "./ProductCartControl"
import "./ProductLists.css"

type ListProduct = { code: string; name: string; img: string; price?: number }
type ProductList = { id: string; title: string; description: string; products: ListProduct[] }
const key = "consortiumProductLists"
const event = "consortiumListsUpdated"
const F = { fontFamily: "'Vazirmatn', sans-serif" }
const button = "min-h-11 rounded-xl px-5 py-2.5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#370080]"
const primary = `${button} bg-[#CA165C] text-white`
const secondary = `${button} border border-[#CA165C] bg-white text-[#CA165C]`
function readLists(): ProductList[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]") } catch { return [] }
}
function useLists() {
  const [lists, setLists] = useState<ProductList[]>(readLists)
  useEffect(() => {
    const refresh = () => setLists(readLists())
    window.addEventListener(event, refresh); window.addEventListener("storage", refresh)
    return () => { window.removeEventListener(event, refresh); window.removeEventListener("storage", refresh) }
  }, [])
  const save = (next: ProductList[]) => {
    localStorage.setItem(key, JSON.stringify(next)); setLists(next); window.dispatchEvent(new Event(event))
  }
  return { lists, save }
}

export function ProductListButton({ product }: { product: ListProduct }) {
  const { lists, save } = useLists()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<"select" | "create" | "success">("select")
  const [selected, setSelected] = useState("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState("")
  const active = open || lists.some(list => list.products.some(item => item.code === product.code))
  const close = () => setOpen(false)
  const deleteList = (id: string) => {
    const next = readLists().filter(list => list.id !== id)
    save(next)
    if (selected === id) setSelected(next[0]?.id ?? "")
    setError("")
  }
  const createList = () => {
    if (!title.trim()) { setError("لطفاً عنوان لیست را وارد کنید."); return }
    const id = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 8)
    save([...readLists(), { id, title: title.trim(), description: description.trim(), products: [] }])
    setSelected(id); setStep("select"); setError("")
  }
  const addProduct = () => {
    if (!selected) { setError("لطفاً یک لیست انتخاب کنید."); return }
    const current = readLists()
    if (!current.some(list => list.id === selected)) { setError("لطفاً یک لیست انتخاب کنید."); return }
    save(current.map(list => list.id === selected ? { ...list, products: list.products.some(item => item.code === product.code) ? list.products : [...list.products, product] } : list))
    setStep("success"); setError("")
    showProductActionNotice("کالا با موفقیت به لیست شما اضافه شد.")
  }
  return (
    <Dialog open={open} onOpenChange={next => { setOpen(next); if (next) { setStep("select"); setSelected(lists[0]?.id ?? ""); setError(""); setTitle(""); setDescription(""); showProductActionNotice("لیست موردنظر خود را انتخاب کنید.") } }}>
      <DialogTrigger asChild>
        <button type="button" aria-label="افزودن به لیست" aria-pressed={active} className="flex h-11 w-8 shrink-0 items-center justify-center rounded-lg bg-transparent focus-visible:outline-2 focus-visible:outline-[#CA165C]">
          <img src={active ? listActiveIcon : listIcon} alt="" className="size-[29.3333px] shrink-0 object-contain" />
        </button>
      </DialogTrigger>
      <DialogContent dir="rtl" style={F} className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-[28px] border-gray-200 bg-white p-6 text-[15px] text-[#1E2939] sm:max-w-[460px] [&>button.absolute]:left-4 [&>button.absolute]:right-auto [&>button.absolute]:top-4 [&>button.absolute]:flex [&>button.absolute]:size-10 [&>button.absolute]:items-center [&>button.absolute]:justify-center [&>button.absolute]:text-[#CA165C] [&>button.absolute]:focus:ring-0 [&>button.absolute]:focus:ring-offset-0">
        <DialogHeader className={step === "success" ? "items-center gap-4 text-center sm:text-center" : "border-b border-gray-200 pb-4 pl-10 text-right sm:text-right"}>
          {step === "success" && <span className="flex size-14 items-center justify-center text-[#09A8A3]" aria-hidden="true"><CheckCircle size={28} strokeWidth={1.6} /></span>}
          <DialogTitle className="text-[16px] font-semibold">{step === "success" ? "با موفقیت ثبت شد." : step === "create" ? "لیست جدید" : "افزودن به لیست"}</DialogTitle>
        </DialogHeader>
        <DialogDescription className={step === "create" ? "sr-only" : `${step === "success" ? "text-center text-sm" : "text-right text-[15px]"} font-normal leading-7 text-[#6A7282]`}>
          {step === "success" ? "کالا با موفقیت در لیست شما ثبت شد." : step === "create" ? "عنوان و توضیحات لیست جدید را وارد کنید." : "کالا را به کدام لیست اضافه می‌کنید؟"}
        </DialogDescription>
        {step === "select" && <>
          <button type="button" onClick={() => { setStep("create"); setError("") }} className="flex min-h-11 w-fit items-center justify-self-end gap-2 rounded-lg px-1 text-right font-semibold text-[#CA165C] focus-visible:outline-2 focus-visible:outline-[#CA165C]"><Plus size={19} aria-hidden="true" />لیست جدید</button>
          <div className="max-h-56 space-y-2 overflow-y-auto">
            {lists.map(list => <div key={list.id} className="flex min-h-14 items-center rounded-xl border border-gray-200 bg-[#FCFCFD]">
              <label className="flex min-h-14 min-w-0 flex-1 cursor-pointer items-center gap-3 px-4 py-3">
              <input type="radio" name="product-list" value={list.id} checked={selected === list.id} onChange={() => { setSelected(list.id); setError("") }} className="sr-only peer" />
              <span className={`flex size-5 shrink-0 items-center justify-center rounded-md border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#370080] ${selected === list.id ? "border-[#370080] bg-[#370080] text-white" : "border-gray-300"}`} aria-hidden="true">{selected === list.id && <Check size={14} />}</span>
              <span className="min-w-0 break-words text-[14px]">{list.title}</span>
              </label>
              <button type="button" onClick={() => deleteList(list.id)} aria-label={`حذف لیست ${list.title}`} title="حذف لیست" className="ml-1 flex size-11 shrink-0 items-center justify-center rounded-xl text-[#CA165C] hover:bg-[#CA165C]/5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#CA165C]"><Trash2 size={18} strokeWidth={1.8} aria-hidden="true" /></button>
            </div>)}
            {!lists.length && <p className="py-2 text-sm leading-6 text-[#6A7282]">هنوز لیستی ندارید؛ اولین لیست خود را بسازید.</p>}
          </div>
          {error && <p role="alert" className="text-[#CA165C]">{error}</p>}
          <div dir="ltr" className="mt-2 flex justify-start gap-2"><button type="button" onClick={addProduct} className={primary}>افزودن به لیست</button><button type="button" onClick={close} className={secondary}>انصراف</button></div>
        </>}
        {step === "create" && <form onSubmit={e => { e.preventDefault(); createList() }} className="space-y-5" noValidate>
          <div><label htmlFor="product-list-title" className="mb-2 block font-semibold">عنوان لیست <span className="text-[#CA165C]">(الزامی)</span></label><input id="product-list-title" autoFocus value={title} maxLength={80} onChange={e => { setTitle(e.target.value); setError("") }} aria-required="true" aria-invalid={!!error} aria-describedby={error ? "product-list-error" : undefined} className={`min-h-12 w-full rounded-xl border bg-gray-50/50 px-3 text-[15px] outline-none focus-visible:outline-2 focus-visible:outline-[#370080] ${error ? "border-[#CA165C]" : "border-gray-200"}`} /></div>
          <div><label htmlFor="product-list-description" className="mb-2 block font-semibold">توضیحات</label><textarea id="product-list-description" value={description} maxLength={500} onChange={e => setDescription(e.target.value)} rows={4} className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/50 p-3 text-[15px] outline-none focus-visible:outline-2 focus-visible:outline-[#370080]" /></div>
          {error && <p id="product-list-error" role="alert" className="text-[#CA165C]">{error}</p>}
          <div dir="ltr" className="flex justify-start gap-2"><button type="submit" className={primary}>افزودن به لیست</button><button type="button" onClick={() => { setStep("select"); setError("") }} className={secondary}>انصراف</button></div>
        </form>}
        {step === "success" && <div className="space-y-3 text-center">
          <button type="button" onClick={() => { close(); navigate(`/profile?section=lists&list=${encodeURIComponent(selected)}`) }} className={`${primary} w-full`}>برای دیدن لیست کلیک کنید</button>
        </div>}
      </DialogContent>
    </Dialog>
  )
}

function CreateProductListButton() {
  const { save } = useLists()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState("")
  const createList = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) { setError("لطفاً عنوان لیست را وارد کنید."); return }
    const id = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 8)
    save([...readLists(), { id, title: title.trim(), description: description.trim(), products: [] }])
    setOpen(false)
  }
  return <Dialog open={open} onOpenChange={next => { setOpen(next); if (next) { setTitle(""); setDescription(""); setError("") } }}>
    <DialogTrigger asChild><button type="button" className={`${primary} inline-flex items-center gap-2`}><Plus size={18} aria-hidden="true" />افزودن لیست جدید</button></DialogTrigger>
    <DialogContent dir="rtl" style={F} className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-[28px] border-gray-200 bg-white p-6 text-[15px] text-[#1E2939] sm:max-w-[460px] [&>button.absolute]:left-4 [&>button.absolute]:right-auto [&>button.absolute]:top-4 [&>button.absolute]:flex [&>button.absolute]:size-10 [&>button.absolute]:items-center [&>button.absolute]:justify-center [&>button.absolute]:text-[#CA165C] [&>button.absolute]:focus:ring-0 [&>button.absolute]:focus:ring-offset-0">
      <DialogHeader className="border-b border-gray-200 pb-4 pl-10 text-right sm:text-right"><DialogTitle className="text-[16px] font-semibold">لیست جدید</DialogTitle></DialogHeader>
      <DialogDescription className="sr-only">عنوان و توضیحات لیست جدید را وارد کنید.</DialogDescription>
      <form onSubmit={createList} className="space-y-5" noValidate>
        <div><label htmlFor="profile-list-title" className="mb-2 block font-semibold">عنوان لیست <span className="text-[#CA165C]">(الزامی)</span></label><input id="profile-list-title" value={title} maxLength={80} onChange={e => { setTitle(e.target.value); setError("") }} aria-required="true" aria-invalid={!!error} aria-describedby={error ? "profile-list-error" : undefined} className={`min-h-12 w-full rounded-xl border bg-gray-50/50 px-3 text-[15px] outline-none focus-visible:outline-2 focus-visible:outline-[#370080] ${error ? "border-[#CA165C]" : "border-gray-200"}`} /></div>
        <div><label htmlFor="profile-list-description" className="mb-2 block font-semibold">توضیحات</label><textarea id="profile-list-description" value={description} maxLength={500} onChange={e => setDescription(e.target.value)} rows={4} className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/50 p-3 text-[15px] outline-none focus-visible:outline-2 focus-visible:outline-[#370080]" /></div>
        {error && <p id="profile-list-error" role="alert" className="text-[#CA165C]">{error}</p>}
        <div dir="ltr" className="flex justify-start gap-2"><button type="submit" className={primary}>افزودن به لیست</button><button type="button" onClick={() => setOpen(false)} className={secondary}>انصراف</button></div>
      </form>
    </DialogContent>
  </Dialog>
}

export function ProductListsSection() {
  const { lists, save } = useLists()
  const location = useLocation()
  const navigate = useNavigate()
  const requested = new URLSearchParams(location.search).get("list")
  const [selected, setSelected] = useState(requested ?? "")
  useEffect(() => { setSelected(requested ?? "") }, [requested])
  const current = lists.find(list => list.id === selected)
  if (!current && lists.length) return <div style={F} className="min-w-0 space-y-4">
    <div className="flex justify-end"><CreateProductListButton /></div>
    <div className="grid min-w-0 gap-4 sm:grid-cols-2" aria-label="لیست‌های ساخته‌شده">
    {lists.map(list => {
      const target = list.products.length ? `/profile?section=lists&view=mine&list=${encodeURIComponent(list.id)}` : "/products"
      return <article key={list.id} className="flex min-h-36 min-w-0 flex-col items-start justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 text-right transition-shadow hover:shadow-sm">
      <Link to={target} preventScrollReset={list.products.length > 0} className="min-w-0 w-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C]"><h2 className="break-words text-[15px] font-semibold text-[#1E2939]">{list.title}{" "}<span className="whitespace-nowrap text-sm font-normal text-[#6A7282]">({"\u00a0"}{list.products.length.toLocaleString("fa-IR")} کالا{"\u00a0"})</span></h2>{list.description && <p className="mt-2 line-clamp-2 break-words text-sm font-normal leading-6 text-[#6A7282]">{list.description}</p>}</Link>
      <div className="flex w-full items-center justify-between gap-2 text-sm font-normal">
        <button type="button" onClick={() => save(readLists().filter(item => item.id !== list.id))} aria-label={`حذف لیست ${list.title}`} className="flex size-11 shrink-0 items-center justify-start rounded-xl bg-transparent text-[#CA165C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C]"><Trash2 size={18} strokeWidth={1.8} className="translate-y-px" aria-hidden="true" /></button>
        <Link to={target} preventScrollReset={list.products.length > 0} aria-label={list.products.length ? `مشاهده لیست ${list.title}` : `افزودن کالای جدید به لیست ${list.title}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-1 py-2 text-[#CA165C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C]">{!list.products.length && <Plus size={16} className="shrink-0" aria-hidden="true" />}{list.products.length ? "مشاهده لیست" : "افزودن کالای جدید به لیست"}</Link>
      </div>
    </article>})}
    </div>
  </div>
  return <div style={F} className="min-w-0 text-[15px] text-[#1E2939]">
    {!current && <div className="mb-4 flex justify-end"><CreateProductListButton /></div>}
    {current && <div className="mb-4 flex justify-end"><button type="button" onClick={() => { setSelected(""); navigate("/profile?section=lists&view=mine", { preventScrollReset: true }) }} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-[#CA165C] focus-visible:outline-2 focus-visible:outline-[#CA165C]"><ChevronRight size={16} aria-hidden="true" /><span>بازگشت به لیست‌های من</span></button></div>}
    {current && <div className="mb-5"><h2 className="font-semibold">{current.title}</h2>{current.description && <p className="mt-2 whitespace-pre-wrap break-words font-normal leading-7 text-[#6A7282]">{current.description}</p>}</div>}
    {!current?.products.length ? <div className="rounded-2xl border border-gray-200 px-4 py-10 text-center"><List size={32} className="mx-auto mb-4 text-[#370080]" aria-hidden="true" /><p className={`${current ? "mb-5" : "mb-0"} text-[#6A7282]`}>{lists.length ? "هنوز کالایی در این لیست ثبت نشده است." : "هنوز لیستی نساخته‌اید."}</p><Link to="/products" className={`${button} inline-flex items-center ${current ? "bg-[#CA165C] text-white" : "bg-transparent text-black"}`}>{current ? "افزودن کالای جدید به لیست" : "مشاهده محصولات"}</Link></div> : <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{current.products.map(product => {
      const price = product.price ?? (["6130", "6135"].includes(product.code) ? 1085000 : undefined)
      return <article key={product.code} dir="rtl" className="flex min-w-0 items-center gap-4 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="min-w-0 flex-1 text-right">
          <Link to={`/product/${product.code}`} className="block rounded-lg focus-visible:outline-2 focus-visible:outline-[#370080]">
            <h3 className="break-words text-sm font-bold text-gray-800">{product.name}</h3>
            <p className="mt-2.5 text-sm font-normal text-gray-500">{price !== undefined ? `- ${price.toLocaleString("fa-IR")} تومان` : "—"}</p>
          </Link>
          <div className="mt-3 w-full max-w-[184px]"><ProductCartControl compact item={{ id: product.code, code: product.code, name: product.name, img: product.img, unitPrice: price ?? 0 }} /></div>
        </div>
        <div className="relative shrink-0">
          <Link to={`/product/${product.code}`} aria-label={`مشاهده ${product.name}`} className="block size-20 overflow-hidden rounded-xl border border-gray-100 focus-visible:outline-2 focus-visible:outline-[#370080] sm:size-24"><ImageWithFallback src={product.img} alt={product.name} className="h-full w-full object-cover" /></Link>
          <button type="button" aria-label={`حذف ${product.name} از لیست`} onClick={() => save(readLists().map(list => list.id === current.id ? { ...list, products: list.products.filter(item => item.code !== product.code) } : list))} className="absolute -left-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[#CA165C] text-white shadow transition-colors hover:bg-[#D5457D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA165C]"><X size={12} aria-hidden="true" /></button>
        </div>
      </article>
    })}</div>}
  </div>
}
