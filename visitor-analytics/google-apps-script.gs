function doPost(e) {
 const props=PropertiesService.getScriptProperties(),expectedSecret=props.getProperty('SHEETS_SHARED_SECRET'),sheetId=props.getProperty('SPREADSHEET_ID');
 if(!expectedSecret||!sheetId)return json({ok:false,error:'Server is not configured'});
 let data;try{data=JSON.parse(e.postData.contents);}catch(_){return json({ok:false,error:'Invalid JSON'});}
 if(!data||data.secret!==expectedSecret)return json({ok:false,error:'Unauthorized'});
 const ss=SpreadsheetApp.openById(sheetId);let sheet=ss.getSheetByName('Visitor Logs');if(!sheet)sheet=ss.insertSheet('Visitor Logs');
 if(sheet.getLastRow()===0){sheet.appendRow(['Timestamp','Event','Visitor ID','IP Address','Country','Region','City','Timezone','Page','Referrer','Language','Screen','Viewport','Browser / User Agent','Platform']);sheet.setFrozenRows(1);}
 sheet.appendRow([data.timestamp||new Date().toISOString(),data.event||'',data.visitorId||'',data.ipAddress||'',data.country||'',data.region||'',data.city||'',data.timezone||'',data.page||'',data.referrer||'',data.language||'',data.screen||'',data.viewport||'',data.userAgent||'',data.platform||'']);
 return json({ok:true});
}
function json(value){return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);}
