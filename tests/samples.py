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

# Regression samples for number formats and a large shared string table.
from openpyxl.utils.datetime import CALENDAR_MAC_1904
from zipfile import ZipFile, ZIP_DEFLATED
import re
w=Workbook()
s=w.active
s.title="格式复核"
for i,f in enumerate(['#,##0.00 "USD"','0 "days"','yyyy-mm-dd hh:mm','hh:mm','0.00E+00'],1):
 c=s.cell(1,i,1000.75);c.number_format=f
w.save('space/format.xlsx')
w.epoch=CALENDAR_MAC_1904
w.save('space/mac.xlsx')
with ZipFile('space/format.xlsx') as src, ZipFile('space/shared.xlsx','w',compression=ZIP_DEFLATED) as dst:
 for path in src.namelist():
  data=src.read(path)
  if path=='xl/worksheets/sheet1.xml':
   data=re.sub(b'<c r="A1".*?</c>',b'<c r="A1" t="s"><v>7000</v></c>',data)
  if path=='xl/_rels/workbook.xml.rels':
   data=data.replace(b'</Relationships>',b'<Relationship Id="rId100" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>')
  if path=='[Content_Types].xml':
   data=data.replace(b'</Types>',b'<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>')
  dst.writestr(path,data)
 strings=''.join('<si><t>%d %s</t></si>'%(i,'x'*1000) for i in range(7000))
 dst.writestr('xl/sharedStrings.xml','<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+strings+'<si><r><t>目标</t></r><r><t>金额</t></r></si></sst>')
