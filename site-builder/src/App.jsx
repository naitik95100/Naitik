import { useEffect, useRef, useState } from 'react'
import { Moon, Sun, Monitor, Tablet, Smartphone, Undo2, Redo2, Eye, Download, Save } from 'lucide-react'
import interact from 'interactjs'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import './index.css'

function Toolbar({ theme, setTheme, viewport, setViewport, onUndo, onRedo, onPreview, onExport, onSave }) {
  return (
    <div className="h-12 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-3 bg-white dark:bg-neutral-900">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-gray-800 dark:text-gray-100">Builder</span>
        <div className="ml-3 flex items-center gap-1 bg-gray-100 dark:bg-neutral-800 rounded-md p-1">
          <button onClick={() => setViewport('desktop')} className={`p-1.5 rounded ${viewport==='desktop'?'bg-white dark:bg-neutral-700 text-brand-600':'text-gray-600 dark:text-gray-300'}`} title="Desktop"><Monitor size={18}/></button>
          <button onClick={() => setViewport('tablet')} className={`p-1.5 rounded ${viewport==='tablet'?'bg-white dark:bg-neutral-700 text-brand-600':'text-gray-600 dark:text-gray-300'}`} title="Tablet"><Tablet size={18}/></button>
          <button onClick={() => setViewport('mobile')} className={`p-1.5 rounded ${viewport==='mobile'?'bg-white dark:bg-neutral-700 text-brand-600':'text-gray-600 dark:text-gray-300'}`} title="Mobile"><Smartphone size={18}/></button>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onUndo} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-700 dark:text-gray-200" title="Undo"><Undo2 size={18}/></button>
        <button onClick={onRedo} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-700 dark:text-gray-200" title="Redo"><Redo2 size={18}/></button>
        <button onClick={onPreview} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-700 dark:text-gray-200" title="Preview"><Eye size={18}/></button>
        <button onClick={onExport} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-700 dark:text-gray-200" title="Export"><Download size={18}/></button>
        <button onClick={onSave} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-700 dark:text-gray-200" title="Save"><Save size={18}/></button>
        <button onClick={() => setTheme(theme==='dark'?'light':'dark')} className="ml-2 px-2 py-1 rounded bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200" title="Toggle theme">
          {theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}
        </button>
      </div>
    </div>
  )
}

function LeftPanel({ components }) {
  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-neutral-900 overflow-y-auto p-3 space-y-3">
      <div className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Components</div>
      <div className="grid grid-cols-2 gap-2">
        {components.map((c) => (
          <div key={c.type} draggable onDragStart={(e)=>{e.dataTransfer.setData('component', c.type)}}
               className="cursor-grab active:cursor-grabbing select-none border border-gray-200 dark:border-neutral-800 rounded-md p-2 text-sm bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-100 hover:shadow">
            {c.label}
          </div>
        ))}
      </div>
    </aside>
  )
}

function RightPanel({ selected, onPropChange }) {
  if (!selected) {
    return <aside className="w-72 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-neutral-900 p-3 text-sm text-gray-500 dark:text-gray-400">Select an element to edit its properties</aside>
  }
  const numeric = (name,label) => (
    <label className="flex items-center justify-between py-1">
      <span className="text-gray-700 dark:text-gray-200">{label}</span>
      <input type="number" className="w-24 bg-transparent border rounded px-2 py-1 border-gray-200 dark:border-neutral-700 text-gray-800 dark:text-gray-100"
             value={selected.props[name] ?? ''}
             onChange={e=>onPropChange(name, Number(e.target.value))}/>
    </label>
  )
  return (
    <aside className="w-72 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-neutral-900 p-3 space-y-3">
      <div className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Properties</div>
      <div className="space-y-2">
        {numeric('fontSize','Font size')}
        {numeric('padding','Padding')}
        {numeric('margin','Margin')}
        {numeric('borderWidth','Border')}
        <label className="flex items-center justify-between py-1">
          <span className="text-gray-700 dark:text-gray-200">Text</span>
          <input type="text" className="w-40 bg-transparent border rounded px-2 py-1 border-gray-200 dark:border-neutral-700 text-gray-800 dark:text-gray-100"
                 value={selected.props.text ?? ''}
                 onChange={e=>onPropChange('text', e.target.value)} />
        </label>
        <label className="flex items-center justify-between py-1">
          <span className="text-gray-700 dark:text-gray-200">Color</span>
          <input type="color" className="w-16 h-8 bg-transparent rounded"
                 value={selected.props.color ?? '#111827'}
                 onChange={e=>onPropChange('color', e.target.value)} />
        </label>
        <label className="flex items-center justify-between py-1">
          <span className="text-gray-700 dark:text-gray-200">Background</span>
          <input type="color" className="w-16 h-8 bg-transparent rounded"
                 value={selected.props.backgroundColor ?? '#ffffff'}
                 onChange={e=>onPropChange('backgroundColor', e.target.value)} />
        </label>
      </div>
    </aside>
  )
}

const defaultComponents = [
  { type: 'text', label: 'Text' },
  { type: 'heading', label: 'Heading' },
  { type: 'image', label: 'Image' },
  { type: 'video', label: 'Video' },
  { type: 'button', label: 'Button' },
  { type: 'card', label: 'Card' },
  { type: 'divider', label: 'Divider' },
  { type: 'section', label: 'Container/Section' },
  { type: 'navbar', label: 'Navbar' },
  { type: 'footer', label: 'Footer' },
  { type: 'list', label: 'List' },
  { type: 'table', label: 'Table' },
  { type: 'form', label: 'Form' },
  { type: 'input', label: 'Input Field' },
  { type: 'checkbox', label: 'Checkbox' },
  { type: 'radio', label: 'Radio Button' },
  { type: 'dropdown', label: 'Dropdown' },
  { type: 'carousel', label: 'Slider/Carousel' },
  { type: 'icon', label: 'Icon' },
  { type: 'map', label: 'Map Embed' },
  { type: 'social', label: 'Social Embed' },
  { type: 'code', label: 'Code Embed' },
  { type: 'countdown', label: 'Countdown Timer' },
  { type: 'progress', label: 'Progress Bar' },
  { type: 'tabs', label: 'Tabs/Accordion' },
]

function RenderItem({ item }) {
  const common = 'w-full h-full flex items-center justify-center text-gray-900 dark:text-gray-100'
  switch (item.type) {
    case 'text':
      return <div className={common}>{item.props.text || 'Text'}</div>
    case 'heading':
      return <div className={`${common} font-bold text-xl`}>{item.props.text || 'Heading'}</div>
    case 'button':
      return <button className="w-full h-full bg-brand text-white rounded">{item.props.text || 'Button'}</button>
    case 'divider':
      return <div className="w-full h-px bg-gray-300 dark:bg-neutral-700" />
    case 'image':
      return <img className="w-full h-full object-cover" src={item.props.src || 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop'} alt="" />
    case 'video':
      return <video className="w-full h-full" controls src={item.props.src || ''} />
    case 'card':
      return <div className="w-full h-full border border-gray-200 dark:border-neutral-700 rounded p-3"><div className="font-semibold mb-1">Card</div><div className="text-sm opacity-80">Content</div></div>
    case 'section':
      return <div className="w-full h-full bg-gray-100 dark:bg-neutral-800" />
    case 'navbar':
      return <div className="w-full h-full bg-gray-800 text-white flex items-center px-4">Navbar</div>
    case 'footer':
      return <div className="w-full h-full bg-gray-900 text-white flex items-center px-4">Footer</div>
    case 'list':
      return <ul className="list-disc pl-6 text-sm space-y-1"><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul>
    case 'table':
      return (
        <table className="w-full h-full text-sm border-collapse">
          <tbody>
            <tr><td className="border p-2">A1</td><td className="border p-2">B1</td></tr>
            <tr><td className="border p-2">A2</td><td className="border p-2">B2</td></tr>
          </tbody>
        </table>
      )
    case 'form':
      return <form className="w-full h-full p-3 space-y-2"><input className="border rounded px-2 py-1 w-full" placeholder="Your name"/><button className="px-3 py-1 rounded bg-brand text-white">Submit</button></form>
    case 'input':
      return <input className="w-full h-full border rounded px-2" placeholder="Input" />
    case 'checkbox':
      return <label className="flex items-center gap-2"><input type="checkbox" /> Checkbox</label>
    case 'radio':
      return <label className="flex items-center gap-2"><input type="radio" name={`r-${item.id}`} /> Radio</label>
    case 'dropdown':
      return <select className="w-full h-full border rounded px-2"><option>Option A</option><option>Option B</option></select>
    case 'carousel':
      return <div className="w-full h-full bg-gray-200 dark:bg-neutral-700 rounded flex items-center justify-center">Carousel</div>
    case 'icon':
      return <div className={common}>★</div>
    case 'map':
      return <iframe className="w-full h-full" src={item.props.src || 'https://maps.google.com/maps?q=New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed'} />
    case 'social':
      return <div className={common}>Social Embed</div>
    case 'code':
      return <pre className="w-full h-full bg-neutral-900 text-green-300 p-3 overflow-auto text-xs">{item.props.text || '<div>Hello</div>'}</pre>
    case 'countdown':
      return <div className={common}>Countdown</div>
    case 'progress':
      return <div className="w-full h-3 bg-gray-200 rounded"><div className="h-3 bg-brand rounded" style={{ width: `${item.props.value || 50}%` }} /></div>
    case 'tabs':
      return <div className="w-full h-full"><div className="flex gap-2 border-b mb-2"><button className="px-2 py-1 border-b-2 border-brand">Tab 1</button><button className="px-2 py-1">Tab 2</button></div><div className="text-sm">Tab content</div></div>
    default:
      return <div className={common}>Component</div>
  }
}

function CanvasItem({ item, isSelected, onSelect }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return

    interact(node)
      .draggable({
        inertia: true,
        listeners: {
          move (event) {
            const dx = event.dx
            const dy = event.dy
            const id = node.getAttribute('data-id')
            const detail = { id, dx, dy, type: 'move' }
            node.dispatchEvent(new CustomEvent('item:transform', { detail, bubbles: true }))
          },
          end () {
            node.dispatchEvent(new CustomEvent('item:commit', { bubbles: true }))
          },
        },
      })
      .styleCursor(false)
      .resizable({
        edges: { left: true, right: true, bottom: true, top: true },
        inertia: true,
        listeners: {
          move (event) {
            const id = node.getAttribute('data-id')
            const detail = { id, deltaRect: event.deltaRect, type: 'resize' }
            node.dispatchEvent(new CustomEvent('item:transform', { detail, bubbles: true }))
          },
          end () {
            node.dispatchEvent(new CustomEvent('item:commit', { bubbles: true }))
          }
        },
      })
    return () => {
      interact(node).unset()
    }
  }, [])

  const style = {
    position: 'absolute',
    left: item.x,
    top: item.y,
    width: item.w,
    height: item.h,
    fontSize: item.props.fontSize,
    padding: item.props.padding,
    margin: item.props.margin,
    borderWidth: item.props.borderWidth,
    color: item.props.color,
    backgroundColor: item.props.backgroundColor,
    borderStyle: 'solid',
  }
  return (
    <div
      ref={ref}
      onClick={(e)=>{e.stopPropagation(); onSelect(item.id)}}
      className={`group outline-none ${isSelected ? 'ring-2 ring-brand-500' : ''}`}
      style={style}
      data-id={item.id}
    >
      <RenderItem item={item} />
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState('light')
  const [viewport, setViewport] = useState('desktop')
  const [items, setItems] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [isPreview, setIsPreview] = useState(false)
  const historyRef = useRef({ stack: [], index: -1 })
  const canvasRef = useRef(null)

  const selected = items.find(i=>i.id===selectedId)

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', theme==='dark')
  },[theme])

  const pushHistory = (nextItems) => {
    const snapshot = JSON.stringify(nextItems)
    const { stack, index } = historyRef.current
    const newStack = stack.slice(0, index + 1)
    newStack.push(snapshot)
    historyRef.current = { stack: newStack, index: newStack.length - 1 }
  }
  useEffect(()=>{ pushHistory(items) },[])

  const applyTransform = (detail) => {
    setItems(prev => {
      const next = prev.map(i => {
        if (i.id !== detail.id) return i
        const grid = 8
        if (detail.type === 'move') {
          const nx = Math.round((i.x + detail.dx) / grid) * grid
          const ny = Math.round((i.y + detail.dy) / grid) * grid
          return { ...i, x: nx, y: ny }
        } else if (detail.type === 'resize') {
          const w = Math.max(40, Math.round((i.w + detail.deltaRect.width) / grid) * grid)
          const h = Math.max(24, Math.round((i.h + detail.deltaRect.height) / grid) * grid)
          const x = Math.round((i.x + detail.deltaRect.left) / grid) * grid
          const y = Math.round((i.y + detail.deltaRect.top) / grid) * grid
          return { ...i, x, y, w, h }
        }
        return i
      })
      return next
    })
  }

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const onTransform = (e) => applyTransform(e.detail)
    const onCommit = () => pushHistory(items)
    el.addEventListener('item:transform', onTransform)
    el.addEventListener('item:commit', onCommit)
    return () => {
      el.removeEventListener('item:transform', onTransform)
      el.removeEventListener('item:commit', onCommit)
    }
  }, [items])

  const handleDrop = (e) => {
    e.preventDefault()
    const type = e.dataTransfer.getData('component')
    if (!type) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.round((e.clientX - rect.left) / 8) * 8
    const y = Math.round((e.clientY - rect.top) / 8) * 8
    const id = Math.random().toString(36).slice(2)
    const baseSize = { w: 240, h: ['divider'].includes(type) ? 2 : 80 }
    const next = [...items, { id, type, x, y, ...baseSize, props: {} }]
    setItems(next)
    setSelectedId(id)
    pushHistory(next)
  }

  const onPropChange = (name, value) => {
    const next = items.map(i => i.id===selectedId ? { ...i, props: { ...i.props, [name]: value } } : i)
    setItems(next)
    pushHistory(next)
  }

  const onUndo = () => {
    const { stack, index } = historyRef.current
    if (index <= 0) return
    const newIndex = index - 1
    historyRef.current.index = newIndex
    const snapshot = JSON.parse(stack[newIndex])
    setItems(snapshot)
  }
  const onRedo = () => {
    const { stack, index } = historyRef.current
    if (index >= stack.length - 1) return
    const newIndex = index + 1
    historyRef.current.index = newIndex
    const snapshot = JSON.parse(stack[newIndex])
    setItems(snapshot)
  }

  const onPreview = () => setIsPreview(p=>!p)

  const makeHTML = () => {
    const el = (i) => {
      const style = `position:absolute;left:${i.x}px;top:${i.y}px;width:${i.w}px;height:${i.h}px;` +
        (i.props.fontSize?`font-size:${i.props.fontSize}px;`:'') +
        (i.props.padding?`padding:${i.props.padding}px;`:'') +
        (i.props.margin?`margin:${i.props.margin}px;`:'') +
        (i.props.borderWidth?`border:${i.props.borderWidth}px solid #e5e7eb;`:'') +
        (i.props.color?`color:${i.props.color};`:'') +
        (i.props.backgroundColor?`background:${i.props.backgroundColor};`:'')
      const content = i.type === 'text' ? (i.props.text || 'Text')
        : i.type === 'heading' ? `<strong>${i.props.text || 'Heading'}</strong>`
        : i.type === 'button' ? `<button style=\"all:unset;display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#6366F1;color:#fff;border-radius:6px;padding:8px 12px\">${i.props.text || 'Button'}</button>`
        : i.type === 'divider' ? `<div style=\"width:100%;height:1px;background:#e5e7eb\"></div>`
        : i.type === 'image' ? `<img src=\"${i.props.src || 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop'}\" style=\"width:100%;height:100%;object-fit:cover\"/>`
        : i.type === 'video' ? `<video controls style=\"width:100%;height:100%\" src=\"${i.props.src || ''}\"></video>`
        : `<div style=\"display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-family:system-ui\">${i.type}</div>`
      return `<div style=\"${style}\">${content}</div>`
    }
    const body = `<div style=\"position:relative;margin:24px auto;border:1px solid #e5e7eb;width:1100px;height:700px\">${items.map(el).join('')}</div>`
    return `<!doctype html><html><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"/><title>Export</title></head><body>${body}</body></html>`
  }

  const onExport = async () => {
    const zip = new JSZip()
    zip.file('index.html', makeHTML())
    const blob = await zip.generateAsync({ type: 'blob' })
    saveAs(blob, 'export.zip')
  }

  const onSave = () => {
    const data = { items }
    const blob = new Blob([JSON.stringify(data,null,2)], { type: 'application/json' })
    saveAs(blob, 'project.json')
    localStorage.setItem('builder-project', JSON.stringify(data))
  }

  useEffect(()=>{
    const saved = localStorage.getItem('builder-project')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.items) setItems(parsed.items)
      } catch {}
    }
  },[])

  return (
    <div className={`h-full flex flex-col ${isPreview ? 'preview' : ''} bg-gray-50 dark:bg-neutral-950`}>
      <Toolbar theme={theme} setTheme={setTheme} viewport={viewport} setViewport={setViewport}
               onUndo={onUndo} onRedo={onRedo} onPreview={onPreview} onExport={onExport} onSave={onSave} />
      <div className="flex flex-1 min-h-0">
        {!isPreview && <LeftPanel components={defaultComponents} />}
        <main className="flex-1 overflow-auto bg-[conic-gradient(at_0%_0%,#f9fafb_25%,#ffffff_0_50%,#f9fafb_0_75%,#ffffff_0)] bg-[length:20px_20px] dark:bg-[conic-gradient(at_0%_0%,#0b0b0b_25%,#0f0f0f_0_50%,#0b0b0b_0_75%,#0f0f0f_0)]" onDragOver={(e)=>e.preventDefault()} onDrop={handleDrop} onClick={()=>setSelectedId(null)}>
          <div ref={canvasRef} className="relative mx-auto my-6 bg-white dark:bg-neutral-900 shadow border border-gray-200 dark:border-neutral-800"
               style={{ width: viewport==='desktop'? 1100 : viewport==='tablet'? 820 : 400, height: 700 }}>
            {items.map(item => (
              <CanvasItem key={item.id} item={item} isSelected={item.id===selectedId}
                          onSelect={setSelectedId} />
            ))}
          </div>
        </main>
        {!isPreview && <RightPanel selected={selected} onPropChange={onPropChange} />}
      </div>
    </div>
  )
}

export default App
