from pathlib import Path
Path("space").mkdir(exist_ok=False)
from docx import Document
from pptx import Presentation
from openpyxl import Workbook
from reportlab.pdfgen.canvas import Canvas
d=Document();d.add_heading('预算规划',1);d.add_paragraph('本次推广的预算上限为 30 万元，主要用于推广。');d.save('space/plan.docx')
p=Presentation()
for title in ['预算规划','渠道安排']:
 s=p.slides.add_slide(p.slide_layouts[0]);s.shapes.title.text=title;s.placeholders[1].text='预算上限为 30 万元'
p.save('space/plan.pptx')
w=Workbook();s=w.active;s.title='推广费'
for row in [['项目','用途','计划','实际'],['门店','试饮',10,12],['合计','预算',10,'=SUM(D2:D2)']]:s.append(row)
w.save('space/money.xlsx')
c=Canvas('space/test.pdf')
for i in (1,2):c.drawString(60,730,'Budget sheet %d. Target 30. Actual 32.'%i);c.showPage()
c.save()
from pathlib import Path
Path("space/proposal.md").write_text("# 预算复核\n\n本次推广的预算上限为 30 万元，主要用于推广。\n",encoding="utf-8")
Path("space/demo.html").write_text('<nav><h2>首页</h2><button>立即报名</button></nav><footer><h2>页尾</h2><button>立即报名</button></footer>', encoding='utf-8')
Path("space/repeat.md").write_text("# 重复句\n\n🙂 **复核** [金额](#金额)。\n\n🙂 **复核** [金额](#金额)。\n", encoding='utf-8')
w=Workbook()
s=w.active
s.title='推广费'
s.append(["项目","实际","计划","状态"])
s.append([8,0.25,10,'=SUM(C2:C3)'])
s["A2"].number_format='0000'
s["B2"].number_format='0%'
s.append(["隐藏资料",99999])
s.row_dimensions[3].hidden=True
s.append(["合计",None,None,'#N/A'])
s.merge_cells("A4:C4")
s["D7"]=32
w.create_sheet("其他")["D7"]=12
w.save('space/edge.xlsx')
