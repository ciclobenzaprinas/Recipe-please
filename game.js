/* RECIPE, PLEASE — Edición 1.9.222. Veintitrés pacientes chilenos más (48 en total); carnets de pelo rubio y rojo válidos, carnet falso de pelo negro, caso sin carnet con quetiapina 50 mg, menor de 17; carnet con pelo azul válido; carnets pendientes sin accesorio; mecanismo de carnet falso. */
'use strict';
const TUGUEL_FIRST_VISIT_INDEX=2;
const SIS_UNLOCK_DAY=2;
const STOLEN_FOLIO_ALERT='Dr. Ernesto Valdés · Folios no válidos 003450–003499.';
const SIS_UNLOCK_NOTICE={
 key:'sis-unlock',day:SIS_UNLOCK_DAY,title:'NUEVA HERRAMIENTA · REGISTRO SIS',
 body:`Desde el día ${SIS_UNLOCK_DAY} puedes consultar el Registro SIS ficticio para verificar si un prescriptor aparece inscrito y revisar su firma de referencia.`,
 type:'sistema',seen:false
};
const VICTOR_DONATION=100;
const SCHOOL_CLOTH_PRICE=10000;
const DIRTY_CLOTH='Tela sucia';
const CLEAN_CLOTH='Tela limpia';
const TACA_PREVIEW=window.location?.search==='?escenas=carlitos';
const SAVE_KEY='bajo_receta_alfa_v1'; // Save format kept for compatibility
function assetUrl(path){return path} // Standalone build embeds assets without changing gameplay
const app=document.getElementById('app');
const toastEl=document.getElementById('toast');
const DRUGS={"quetiapina50":{"name":"Quetiapina","mg":"50 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Salud mental","form":"comprimidos"},"losartan":{"name":"Losartán","mg":"50 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"carvedilol_25_mg_comprimidos":{"name":"Carvedilol","mg":"25 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"metformin":{"name":"Metformina","mg":"850 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"amoxicillin":{"name":"Amoxicilina","mg":"500 mg","pack":"cápsulas/comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"cápsulas/comprimidos"},"clonazepam2":{"name":"Clonazepam","mg":"2 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":8,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"clonazepam05":{"name":"Clonazepam","mg":"0,5 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":10,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"clotiazepam10":{"name":"Clotiazepam","mg":"10 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":12,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"methylphenidate":{"name":"Metilfenidato","mg":"10 mg","pack":"30 comprimidos","kind":"CHEQUE","stock":7,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"carvedilol_3_125_mg_comprimidos":{"name":"Carvedilol","mg":"3,125 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"carvedilol_6_25_mg_comprimidos":{"name":"Carvedilol","mg":"6,25 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"carvedilol_12_5_mg_comprimidos":{"name":"Carvedilol","mg":"12,5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"bisoprolol_1_25_mg_comprimidos":{"name":"Bisoprolol","mg":"1,25 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"bisoprolol_2_5_mg_comprimidos":{"name":"Bisoprolol","mg":"2,5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"bisoprolol_5_mg_comprimidos":{"name":"Bisoprolol","mg":"5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"bisoprolol_10_mg_comprimidos":{"name":"Bisoprolol","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"atenolol_50_mg_comprimidos":{"name":"Atenolol","mg":"50 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"atenolol_100_mg_comprimidos":{"name":"Atenolol","mg":"100 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"propranolol_10_mg_comprimidos":{"name":"Propranolol","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"propranolol_40_mg_comprimidos":{"name":"Propranolol","mg":"40 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"losartan_100_mg_comprimidos":{"name":"Losartán","mg":"100 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"valsartan_80_mg_comprimidos":{"name":"Valsartán","mg":"80 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"valsartan_160_mg_comprimidos":{"name":"Valsartán","mg":"160 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"valsartan_320_mg_comprimidos":{"name":"Valsartán","mg":"320 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"enalapril_5_mg_comprimidos":{"name":"Enalapril","mg":"5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"enalapril_10_mg_comprimidos":{"name":"Enalapril","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"enalapril_20_mg_comprimidos":{"name":"Enalapril","mg":"20 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"amlodipino_5_mg_comprimidos":{"name":"Amlodipino","mg":"5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"amlodipino_10_mg_comprimidos":{"name":"Amlodipino","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"hidroclorotiazida_25_mg_comprimidos":{"name":"Hidroclorotiazida","mg":"25 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"hidroclorotiazida_50_mg_comprimidos":{"name":"Hidroclorotiazida","mg":"50 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"furosemida_40_mg_comprimidos":{"name":"Furosemida","mg":"40 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"espironolactona_25_mg_comprimidos":{"name":"Espironolactona","mg":"25 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"espironolactona_100_mg_comprimidos":{"name":"Espironolactona","mg":"100 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"atorvastatina_10_mg_comprimidos":{"name":"Atorvastatina","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"atorvastatina_20_mg_comprimidos":{"name":"Atorvastatina","mg":"20 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"atorvastatina_40_mg_comprimidos":{"name":"Atorvastatina","mg":"40 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"atorvastatina_80_mg_comprimidos":{"name":"Atorvastatina","mg":"80 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"rosuvastatina_5_mg_comprimidos":{"name":"Rosuvastatina","mg":"5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"rosuvastatina_10_mg_comprimidos":{"name":"Rosuvastatina","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"rosuvastatina_20_mg_comprimidos":{"name":"Rosuvastatina","mg":"20 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"rosuvastatina_40_mg_comprimidos":{"name":"Rosuvastatina","mg":"40 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"clopidogrel_75_mg_comprimidos":{"name":"Clopidogrel","mg":"75 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Cardiovasculares","form":"comprimidos"},"levotiroxina_25_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"25 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_50_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"50 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_75_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"75 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_88_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"88 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_100_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"100 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_112_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"112 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_125_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"125 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_137_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"137 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_150_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"150 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_175_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"175 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"levotiroxina_200_mcg_comprimidos_mcg":{"name":"Levotiroxina","mg":"200 mcg","pack":"comprimidos (mcg)","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos (mcg)"},"metformina_500_mg_comprimidos":{"name":"Metformina","mg":"500 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"metformina_1000_mg_comprimidos":{"name":"Metformina","mg":"1000 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"metformina_500_mg_lp_comprimidos_lp":{"name":"Metformina","mg":"500 mg LP","pack":"comprimidos LP","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos LP"},"metformina_750_mg_lp_comprimidos_lp":{"name":"Metformina","mg":"750 mg LP","pack":"comprimidos LP","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos LP"},"metformina_1000_mg_lp_comprimidos_lp":{"name":"Metformina","mg":"1000 mg LP","pack":"comprimidos LP","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos LP"},"glibenclamida_5_mg_comprimidos":{"name":"Glibenclamida","mg":"5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"sitagliptina_25_mg_comprimidos":{"name":"Sitagliptina","mg":"25 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"sitagliptina_50_mg_comprimidos":{"name":"Sitagliptina","mg":"50 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"sitagliptina_100_mg_comprimidos":{"name":"Sitagliptina","mg":"100 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"empagliflozina_10_mg_comprimidos":{"name":"Empagliflozina","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"empagliflozina_25_mg_comprimidos":{"name":"Empagliflozina","mg":"25 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"drospirenona_etinilestradiol_3_mg_0_02_mg_comprimidos_combinados":{"name":"Drospirenona + etinilestradiol","mg":"3 mg + 0,02 mg","pack":"comprimidos combinados","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos combinados"},"drospirenona_etinilestradiol_3_mg_0_03_mg_comprimidos_combinados":{"name":"Drospirenona + etinilestradiol","mg":"3 mg + 0,03 mg","pack":"comprimidos combinados","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos combinados"},"levonorgestrel_etinilestradiol_0_15_mg_0_03_mg_comprimidos_combinados":{"name":"Levonorgestrel + etinilestradiol","mg":"0,15 mg + 0,03 mg","pack":"comprimidos combinados","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos combinados"},"desogestrel_75_mcg_comprimidos":{"name":"Desogestrel","mg":"75 mcg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Endocrinos y metabólicos","form":"comprimidos"},"amoxicilina_875_mg_capsulas_comprimidos":{"name":"Amoxicilina","mg":"875 mg","pack":"cápsulas/comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"cápsulas/comprimidos"},"amoxicilina_250_mg_5_ml_suspension_oral":{"name":"Amoxicilina","mg":"250 mg/5 mL","pack":"suspensión oral","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"suspensión oral"},"amoxicilina_500_mg_5_ml_suspension_oral":{"name":"Amoxicilina","mg":"500 mg/5 mL","pack":"suspensión oral","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"suspensión oral"},"amoxicilina_acido_clavulanico_500_mg_125_mg_comprimidos":{"name":"Amoxicilina + ácido clavulánico","mg":"500 mg + 125 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"amoxicilina_acido_clavulanico_875_mg_125_mg_comprimidos":{"name":"Amoxicilina + ácido clavulánico","mg":"875 mg + 125 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"amoxicilina_acido_clavulanico_400_mg_57_mg_5_ml_suspension_oral":{"name":"Amoxicilina + ácido clavulánico","mg":"400 mg + 57 mg/5 mL","pack":"suspensión oral","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"suspensión oral"},"cefadroxilo_500_mg_capsulas":{"name":"Cefadroxilo","mg":"500 mg","pack":"cápsulas","kind":"RETENIDA_COMUN","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"cápsulas"},"cefadroxilo_250_mg_5_ml_suspension_oral":{"name":"Cefadroxilo","mg":"250 mg/5 mL","pack":"suspensión oral","kind":"RETENIDA_COMUN","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"suspensión oral"},"azitromicina_500_mg_comprimidos":{"name":"Azitromicina","mg":"500 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"azitromicina_200_mg_5_ml_suspension_oral":{"name":"Azitromicina","mg":"200 mg/5 mL","pack":"suspensión oral","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"suspensión oral"},"claritromicina_250_mg_comprimidos":{"name":"Claritromicina","mg":"250 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"claritromicina_500_mg_comprimidos":{"name":"Claritromicina","mg":"500 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"claritromicina_125_mg_5_ml_suspension_oral":{"name":"Claritromicina","mg":"125 mg/5 mL","pack":"suspensión oral","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"suspensión oral"},"claritromicina_250_mg_5_ml_suspension_oral":{"name":"Claritromicina","mg":"250 mg/5 mL","pack":"suspensión oral","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"suspensión oral"},"ciprofloxacino_250_mg_comprimidos":{"name":"Ciprofloxacino","mg":"250 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"ciprofloxacino_500_mg_comprimidos":{"name":"Ciprofloxacino","mg":"500 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"ciprofloxacino_750_mg_comprimidos":{"name":"Ciprofloxacino","mg":"750 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"doxiciclina_100_mg_comprimidos":{"name":"Doxiciclina","mg":"100 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"nitrofurantoina_50_mg_capsulas":{"name":"Nitrofurantoína","mg":"50 mg","pack":"cápsulas","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"cápsulas"},"nitrofurantoina_100_mg_capsulas":{"name":"Nitrofurantoína","mg":"100 mg","pack":"cápsulas","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"cápsulas"},"metronidazol_500_mg_comprimidos":{"name":"Metronidazol","mg":"500 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"aciclovir_200_mg_comprimidos":{"name":"Aciclovir","mg":"200 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"aciclovir_400_mg_comprimidos":{"name":"Aciclovir","mg":"400 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"aciclovir_800_mg_comprimidos":{"name":"Aciclovir","mg":"800 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinfecciosos","form":"comprimidos"},"omeprazol_20_mg_capsulas":{"name":"Omeprazol","mg":"20 mg","pack":"cápsulas","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"cápsulas"},"omeprazol_40_mg_capsulas":{"name":"Omeprazol","mg":"40 mg","pack":"cápsulas","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"cápsulas"},"esomeprazol_20_mg_comprimidos":{"name":"Esomeprazol","mg":"20 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"comprimidos"},"esomeprazol_40_mg_comprimidos":{"name":"Esomeprazol","mg":"40 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"comprimidos"},"trimebutina_200_mg_comprimidos":{"name":"Trimebutina","mg":"200 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"comprimidos"},"trimebutina_300_mg_lp_comprimidos_lp":{"name":"Trimebutina","mg":"300 mg LP","pack":"comprimidos LP","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"comprimidos LP"},"salbutamol_100_mcg_dosis_inhalador_200_dosis":{"name":"Salbutamol","mg":"100 mcg/dosis","pack":"inhalador 200 dosis","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"inhalador 200 dosis"},"budesonida_200_mcg_dosis_inhalador":{"name":"Budesonida","mg":"200 mcg/dosis","pack":"inhalador","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"inhalador"},"budesonida_400_mcg_dosis_inhalador":{"name":"Budesonida","mg":"400 mcg/dosis","pack":"inhalador","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"inhalador"},"fexofenadina_120_mg_comprimidos":{"name":"Fexofenadina","mg":"120 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"comprimidos"},"fexofenadina_180_mg_comprimidos":{"name":"Fexofenadina","mg":"180 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"comprimidos"},"bilastina_20_mg_comprimidos":{"name":"Bilastina","mg":"20 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Gastrointestinales y respiratorios","form":"comprimidos"},"celecoxib_100_mg_capsulas":{"name":"Celecoxib","mg":"100 mg","pack":"cápsulas","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"cápsulas"},"celecoxib_200_mg_capsulas":{"name":"Celecoxib","mg":"200 mg","pack":"cápsulas","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"cápsulas"},"etoricoxib_60_mg_comprimidos":{"name":"Etoricoxib","mg":"60 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"etoricoxib_90_mg_comprimidos":{"name":"Etoricoxib","mg":"90 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"etoricoxib_120_mg_comprimidos":{"name":"Etoricoxib","mg":"120 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"meloxicam_7_5_mg_comprimidos":{"name":"Meloxicam","mg":"7,5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"meloxicam_15_mg_comprimidos":{"name":"Meloxicam","mg":"15 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"diclofenaco_sodico_50_mg_comprimidos":{"name":"Diclofenaco sódico","mg":"50 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"diclofenaco_sodico_100_mg_lp_comprimidos_lp":{"name":"Diclofenaco sódico","mg":"100 mg LP","pack":"comprimidos LP","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos LP"},"ciclobenzaprina_5_mg_comprimidos":{"name":"Ciclobenzaprina","mg":"5 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"ciclobenzaprina_10_mg_comprimidos":{"name":"Ciclobenzaprina","mg":"10 mg","pack":"comprimidos","kind":"SIMPLE","stock":0,"book":false,"stockControl":false,"group":"Antiinflamatorios y relajantes","form":"comprimidos"},"clonazepam1":{"name":"Clonazepam","mg":"1 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":10,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"clotiazepam5":{"name":"Clotiazepam","mg":"5 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":12,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"diazepam10":{"name":"Diazepam","mg":"10 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":9,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"alprazolam05":{"name":"Alprazolam","mg":"0,5 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":12,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"alprazolam1":{"name":"Alprazolam","mg":"1 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":8,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"zolpidem5":{"name":"Zolpidem","mg":"5 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":8,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"zolpidem10":{"name":"Zolpidem","mg":"10 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":12,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"zolpidem625":{"name":"Zolpidem","mg":"6,25 mg LP","pack":"30 comprimidos de liberación prolongada","kind":"RETENIDA","stock":10,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos LP"},"zolpidem125":{"name":"Zolpidem","mg":"12,5 mg LP","pack":"30 comprimidos de liberación prolongada","kind":"RETENIDA","stock":7,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos LP"},"lorazepam2":{"name":"Lorazepam","mg":"2 mg","pack":"30 comprimidos","kind":"RETENIDA","stock":9,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"ketazolam30":{"name":"Ketazolam","mg":"30 mg","pack":"20 cápsulas","kind":"RETENIDA","stock":8,"book":true,"stockControl":true,"group":"Control legal","form":"cápsulas"},"buprenorfina5":{"name":"Buprenorfina","mg":"5 mcg/h","pack":"4 parches transdérmicos","kind":"RETENIDA","stock":6,"book":true,"stockControl":true,"group":"Control legal","form":"parches transdérmicos"},"buprenorfina10":{"name":"Buprenorfina","mg":"10 mcg/h","pack":"4 parches transdérmicos","kind":"RETENIDA","stock":7,"book":true,"stockControl":true,"group":"Control legal","form":"parches transdérmicos"},"buprenorfina35":{"name":"Buprenorfina","mg":"35 mcg/h","pack":"4 parches transdérmicos","kind":"RETENIDA","stock":5,"book":true,"stockControl":true,"group":"Control legal","form":"parches transdérmicos"},"fentermina1875":{"name":"Fentermina","mg":"18,75 mg","pack":"30 cápsulas","kind":"CHEQUE","stock":11,"book":true,"stockControl":true,"group":"Control legal","form":"cápsulas"},"fentermina375":{"name":"Fentermina","mg":"37,5 mg","pack":"30 cápsulas","kind":"CHEQUE","stock":9,"book":true,"stockControl":true,"group":"Control legal","form":"cápsulas"},"metilfenidato20":{"name":"Metilfenidato","mg":"20 mg","pack":"30 comprimidos","kind":"CHEQUE","stock":10,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos"},"metilfenidato36":{"name":"Metilfenidato","mg":"36 mg LP","pack":"30 comprimidos de liberación prolongada","kind":"CHEQUE","stock":10,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos LP"},"metilfenidato54":{"name":"Metilfenidato","mg":"54 mg LP","pack":"30 comprimidos de liberación prolongada","kind":"CHEQUE","stock":9,"book":true,"stockControl":true,"group":"Control legal","form":"comprimidos LP"},"lisdexanfetamina20":{"name":"Lisdexanfetamina","mg":"20 mg","pack":"30 cápsulas","kind":"CHEQUE","stock":9,"book":true,"stockControl":true,"group":"Control legal","form":"cápsulas"},"lisdexanfetamina30":{"name":"Lisdexanfetamina","mg":"30 mg","pack":"30 cápsulas","kind":"CHEQUE","stock":9,"book":true,"stockControl":true,"group":"Control legal","form":"cápsulas"},"lisdexanfetamina50":{"name":"Lisdexanfetamina","mg":"50 mg","pack":"30 cápsulas","kind":"CHEQUE","stock":9,"book":true,"stockControl":true,"group":"Control legal","form":"cápsulas"},"lisdexanfetamina70":{"name":"Lisdexanfetamina","mg":"70 mg","pack":"30 cápsulas","kind":"CHEQUE","stock":6,"book":true,"stockControl":true,"group":"Control legal","form":"cápsulas"}};
// Número de Registro (ficticio) de cada presentación de receta cheque, con el formato F-NNNNN/AA.
const CHEQUE_REGISTRY={methylphenidate:'F-37591/23',metilfenidato20:'F-37592/23',metilfenidato36:'F-41208/21',metilfenidato54:'F-41209/21',fentermina1875:'F-29814/19',fentermina375:'F-29815/19',lisdexanfetamina20:'F-52346/24',lisdexanfetamina30:'F-52347/24',lisdexanfetamina50:'F-52348/24',lisdexanfetamina70:'F-52349/24'};
for(const [id,reg] of Object.entries(CHEQUE_REGISTRY))if(DRUGS[id])DRUGS[id].reg=reg;
const rxRegistryShown=p=>p?.rxReg||DRUGS[p?.drug]?.reg||'';
const drugRegLine=p=>rxRegistryShown(p)?`Nº de Registro: ${rxRegistryShown(p)}`:'';
// Número de registro errado en la receta: se compara con el del catálogo del manual.
function registryMismatch(p){const r=DRUGS[p?.drug]?.reg;return Boolean(r&&p.rxReg&&p.rxReg!==r)}
function wrongRegistry(id){const r=DRUGS[id].reg,others=Object.values(CHEQUE_REGISTRY).filter(x=>x!==r);if(Math.random()<0.5)return others[Math.floor(Math.random()*others.length)];const m=/^F-(\d{5})\/(\d{2})$/.exec(r);const i=Math.floor(Math.random()*5);const d=String(m[1]);const nd=String((Number(d[i])+1+Math.floor(Math.random()*8))%10);return 'F-'+d.slice(0,i)+nd+d.slice(i+1)+'/'+m[2]}
// Condición documental por presentación para los casos de esta ficción.
// RETENIDA_COMUN se archiva tras dispensar, pero NO crea folios de libros especiales.
const RETAINED_COMMON_NAMES=new Set(['Amoxicilina','Amoxicilina + ácido clavulánico','Cefadroxilo','Azitromicina','Claritromicina','Ciprofloxacino','Doxiciclina','Nitrofurantoína','Metronidazol']);
for(const [key, d] of Object.entries(DRUGS)){
 if(RETAINED_COMMON_NAMES.has(d.name)) {d.kind='RETENIDA_COMUN';d.book=false;d.stockControl=false;}
}
const ADDITIONAL_RETAINED={
 'prednisona_5': ['Prednisona','5 mg','comprimidos','Corticoides'],
 'prednisona_20': ['Prednisona','20 mg','comprimidos','Corticoides'],
 'dexametasona_4': ['Dexametasona','4 mg','comprimidos','Corticoides'],
 'fluconazol_150': ['Fluconazol','150 mg','cápsulas','Antifúngicos'],
 'itraconazol_100': ['Itraconazol','100 mg','cápsulas','Antifúngicos'],
 'terbinafina_250': ['Terbinafina','250 mg','comprimidos','Antifúngicos'],
 'albendazol_400': ['Albendazol','400 mg','comprimidos','Antiparasitarios'],
 'mebendazol_100': ['Mebendazol','100 mg','comprimidos','Antiparasitarios']
};
for(const [key,[name,mg,pack,group]] of Object.entries(ADDITIONAL_RETAINED)){
 DRUGS[key]={name,mg,pack,kind:'RETENIDA_COMUN',stock:0,book:false,stockControl:false,group,form:pack};
}
// Fenbendazol 25 %: receta blanca (simple), exclusivo de Chemy. Stock 1, nunca se pide ni sale en sorteos de otros pacientes.
DRUGS.ozempic2={name:'Semaglutida',mg:'2 mg/1,5 mL',pack:'pluma inyectable',kind:'SIMPLE',stock:1,book:false,stockControl:false,group:'Endocrinos y metabólicos',form:'pluma inyectable',exclusive:true,refrigerated:true};
for(const k of ['amoxicilina_250_mg_5_ml_suspension_oral','amoxicilina_500_mg_5_ml_suspension_oral','amoxicilina_acido_clavulanico_400_mg_57_mg_5_ml_suspension_oral'])if(DRUGS[k])DRUGS[k].refrigerated=true;
// Refrigerados (2–8 °C) de la cadena de frío del ISP: insulinas y análogo GLP-1. Receta simple, sin control de stock.
for(const [key,name,mg,pack] of [['insulina_nph_100ui','Insulina NPH','100 UI/mL','frasco ampolla'],['insulina_cristalina_100ui','Insulina cristalina','100 UI/mL','frasco ampolla'],['insulina_glargina_100ui','Insulina glargina','100 UI/mL','pluma inyectable'],['liraglutida_18','Liraglutida','18 mg/3 mL','pluma inyectable']])DRUGS[key]={name,mg,pack,kind:'SIMPLE',stock:0,book:false,stockControl:false,group:'Endocrinos y metabólicos',form:pack,refrigerated:true};
DRUGS.fenbendazol25={name:'Fenbendazol',mg:'25 %',pack:'sobres',kind:'SIMPLE',stock:1,book:false,stockControl:false,group:'Antiparasitarios',form:'sobres',exclusive:true};
const CONTROLLED_IDS=Object.keys(DRUGS).filter(id=>DRUGS[id].book);
const CHEQUE_IDS=CONTROLLED_IDS.filter(id=>DRUGS[id].kind==='CHEQUE');
const RETENIDA_IDS=CONTROLLED_IDS.filter(id=>DRUGS[id].kind==='RETENIDA');
const SIMPLE_IDS=Object.keys(DRUGS).filter(id=>!DRUGS[id].book&&!DRUGS[id].exclusive);
const GROUP_NAMES=["Cardiovasculares","Endocrinos y metabólicos","Antiinfecciosos","Corticoides","Antifúngicos","Antiparasitarios","Gastrointestinales y respiratorios","Antiinflamatorios y relajantes","Salud mental"];

const drugName=id=>DRUGS[id]?`${DRUGS[id].name} ${DRUGS[id].mg}`:id;
const ILLEGAL_PRACTICE_REASON='Ejercicio ilegal de la profesión médica';
const DOCTOR_REGISTRY={
 'Dra. Francisca Lagos':{rut:'30.123.456-7',signature:'F. Lagos',title:'Médica Cirujana'},
 'Dr. Héctor Silva':{rut:'31.234.567-8',signature:'H. Silva',title:'Médico Cirujano'},
 'Dra. Verónica Cruz':{rut:'32.345.678-9',signature:'V. Cruz',title:'Médica Cirujana'},
 'Dr. Nicolás Paredes':{rut:'33.456.789-5',signature:'N. Paredes',title:'Médico Cirujano'},
 'Dra. Elisa Molina':{rut:'34.567.890-1',signature:'E. Molina',title:'Médica Cirujana'},
 'Dr. Ernesto Valdés':{rut:'35.678.901-2',signature:'E. Valdes',title:'Médico Cirujano'},
 'Dr. Ysela Creyó':{rut:'36.789.012-3',signature:'Y. Creyo',title:'Médico Cirujano',canPrescribe:true},
 'TM. Mauricio Fuentes':{rut:'37.321.778-4',signature:'M. Fuentes',title:'Tecnólogo Médico',canPrescribe:false},
 'Pod. Camila Navarro':{rut:'38.610.216-5',signature:'C. Navarro',title:'Podóloga',canPrescribe:false},
 'Dra. Fixa Pilar':{rut:'39.481.206-4',signature:'F. Pilar',title:'Médica Veterinaria',canPrescribe:true},
 'Dra. Alice Grooming':{rut:'41.205.318-4',signature:'A. Grooming',title:'Médica Cirujana'}
};
function normalizePrescriberRut(rut){
 return String(rut||'').trim().toUpperCase().replace(/[.\s-]/g,'');
}
function substituteTechnologist(day){
 const first=['Álvaro','Gabriel','Javier','Rodrigo','Víctor','Matías'];
 const surnames=['Rojas','Leiva','Reyes','Soto','Bravo','Silva','Muñoz','Lara'];
 const firstName=first[day%first.length];
 const surname=surnames[Math.floor(day/first.length)%surnames.length];
 const secondSurname=surnames[1+Math.floor(day/(first.length*surnames.length))% (surnames.length-1)];
 return {
  name:`TM. ${firstName} ${surname} ${secondSurname}`,
  rut:rutFmt(39000000+day),signature:`${firstName[0]}. ${surname}`,title:'Tecnólogo Médico',canPrescribe:false
 };
}
function findPrescriberRecord(p){
 if(p.prescriber==='Dra. Alice Grooming'&&typeof groomingBanned==='function'&&groomingBanned())return null;
 if(Object.prototype.hasOwnProperty.call(DOCTOR_REGISTRY,p.prescriber))return DOCTOR_REGISTRY[p.prescriber];
 if(p.kind!=='tmFraud'||!Number.isInteger(p.tmIssuerDay))return null;
 const entry=substituteTechnologist(p.tmIssuerDay);
 return p.prescriber===entry.name?entry:null;
}
function unauthorizedPrescriberCase(p){return p.kind==='tmFraud'||p.kind==='podiatristRx'}
function lookupPrescriber(p){
 const name=p.prescriber;
 const hasName=Boolean(name&&name!=='—');
 const registered=hasName?findPrescriberRecord(p):null;
 const declared=normalizePrescriberRut(p.prescriberRut);
 const hasRut=Boolean(declared&&declared!=='NOINFORMADO'&&declared!=='PENDIENTE');
 if(!hasName)return {status:'incomplete',registered};
 if(!registered)return {status:'unknown',registered};
 if(!hasRut)return {status:'incomplete',registered};
 const expected=normalizePrescriberRut(registered.rut);
 if(declared===expected)return {status:'match',registered};
 const belongsToOther=Object.values(DOCTOR_REGISTRY).some(doctor=>normalizePrescriberRut(doctor.rut)===declared);
 const oneWrongCharacter=declared.length===expected.length&&/^\d+[\dK]$/.test(declared)
  && [...declared].filter((char,index)=>char!==expected[index]).length===1;
 return {status:!belongsToOther&&oneWrongCharacter?'typo':'mismatch',registered};
}
function prescriberIdentityIsFalse(status){
 return status==='unknown'||status==='mismatch';
}
function doctorInfo(name){return DOCTOR_REGISTRY[name]||{rut:'No informado',signature:'M. Salinas',title:'Médico Cirujano'}}
function fictionalSignature(p){return doctorInfo(p?.prescriber).signature}
const SIGNATURE_IDS={
 'Dra. Francisca Lagos':0,'Dr. Héctor Silva':1,'Dra. Verónica Cruz':2,
 'Dr. Nicolás Paredes':3,'Dra. Elisa Molina':4,'Dr. Ernesto Valdés':5,
 'Dr. Ysela Creyó':6,'TM. Mauricio Fuentes':7,'Dr. Simón Araya':8,'Dra. Fixa Pilar':9,'Dra. Alice Grooming':10
};
function signatureArtwork(name,altered=false){
 const id=SIGNATURE_IDS[name];
 const nameToShow=escapeText(name?.replace(/^(?:TM|Pod)\.\s*/,'')||'Firma no encontrada');
 if(id===undefined)return '<span class="signature-notfound">No existe muestra de firma del prescriptor</span>';
 const src='assets/signatures/sig_'+String(id).padStart(2,'0')+(altered?'_forged':'')+'.png';
 return `<img class="signature-png" src="${assetUrl(src)}" alt="Muestra de firma ficticia de ${nameToShow}" draggable="false">`;
}
function prescriptionSignatureArtwork(p){
 if(unauthorizedPrescriberCase(p)&&SIGNATURE_IDS[p.prescriber]===undefined){
  return `<span class="ink-sign">${escapeText(p.signature)}</span>`;
 }
 if(p.kind!=='sicolasMuros')return signatureArtwork(p.prescriber,!validPrescriptionSignature(p));
 return `<svg class="signature-png" viewBox="0 0 192 72" role="img" aria-label="Firma ficticia de Nere Bridges" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#273760" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
 <path d="M14 49Q31 40 41 12C43 6 29 14 20 22Q43 9 51 18C59 26 42 36 30 33Q35 40 51 46M59 48l1 1"/>
 <path d="M63 49Q79 37 86 15C89 6 71 15 65 22Q93 8 103 18C108 25 95 35 82 32M98 43q13-18 11-10t-1 10q4 5 11-7l-2 7q2 5 11-4q6-10 9-6q3 4-11 6q-1 10 11 4l10-11-1 10 10-8q5-2 1 7q3 5 12-5q7-8 8-18m-17 14 23-6"/>
 <path d="M31 55Q114 45 180 54Q138 55 125 63" stroke-width="1.4"/>
 </g></svg>`;
}
function validPrescriptionSignature(p){
 if(p.kind==='stolen')return (p.stolenFolioDefect??'signature')!=='signature';
 return p.kind!=='signatureFraud';
}
function isStolenPrescription(p){
 const folio=Number(p.folio);
 return Number.isInteger(folio)&&folio>=3450&&folio<=3499;
}
function sisPrescriptionStatus(p){
 const result=lookupPrescriber(p);
 if(result.registered&&!prescriberIdentityIsFalse(result.status)&&!validPrescriptionSignature(p)){
  return {...result,status:'signature-mismatch',identityMatches:result.status==='match'};
 }
 return result;
}
function isPaperEvent(p){return p&&['chinese','giftPaper','clubNocturno','tarotera','abuelo'].includes(p.kind)}
function ageFromBirth(date){
 const birth=parseCalendarDate(date);
 if(!birth)return null;
 const today=new Date(Date.UTC(2026,10,15+(game?.day||1)));
 if(!Number.isFinite(birth.getTime())||birth>today)return null;
 let years=today.getUTCFullYear()-birth.getUTCFullYear();
 if(today.getUTCMonth()<birth.getUTCMonth() || (today.getUTCMonth()===birth.getUTCMonth() && today.getUTCDate()<birth.getUTCDate()))years--;
 return years;
}

const pesos=n=>`${n<0?'−':''}$${Math.abs(Math.round(n)).toLocaleString('es-CL')}`;
const z=n=>String(n).padStart(2,'0');
const dateOf=day=>{let d=new Date(Date.UTC(2026,10,15+day));return `${z(d.getUTCDate())}/${z(d.getUTCMonth()+1)}/${d.getUTCFullYear()}`};
const escapeText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rutDv(n){let sum=0,k=2;for(const char of String(n).split('').reverse()){sum+=Number(char)*k;k=k===7?2:k+1}let r=11-(sum%11);return r===11?'0':r===10?'K':String(r)}
function rutFmt(n,dv=null){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'-'+(dv===null?rutDv(n):dv)}
function randomRut(){return 30000000+Math.floor(Math.random()*8000000)}
function typoRut(n){let a=String(n).split('');let i=Math.min(5,a.length-2);a[i]=String((Number(a[i])+1)%10);return a.join('').replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'-'+rutDv(n)}
// Retratos pixelados procedurales, generados por semilla y persistentes en los documentos.
const FIRST_NAMES_F=['Camila','Valentina','Marcela','Florencia','Daniela','Constanza','Carolina','Paula','Andrea','Fernanda','Isabel','María José','Francisca','Laura','Renata','Javiera','Paz','Macarena','Elena','Patricia','Carmen','Mónica','Tamara','Verónica'];
const FIRST_NAMES_M=['Diego','Felipe','Matías','Sebastián','Andrés','Rodrigo','Gabriel','Ignacio','Esteban','Joaquín','Ricardo','Francisco','Martín','Alonso','Nicolás','Pedro','Roberto','Héctor','Luis','Vicente','Cristóbal','Manuel','Benjamín','Patricio'];
const LAST_NAMES=['Rojas','Muñoz','Pérez','Soto','Contreras','Silva','Martínez','Sepúlveda','Morales','Rodríguez','Lagos','Vera','Fuentes','Aravena','Alarcón','González','Castillo','Méndez','Paredes','Véliz','Sandoval','Díaz','Salinas','Jara','Valdés','Navarro','Reyes','Leiva','Carrasco','Torres','Peña','Gutiérrez','Cárdenas','Araya','Molina','Pino'];
// Distribución de aparición de identidades por nacionalidad. No determina el aspecto físico.
const FOREIGN_PATIENT_CHANCE=0.10; // ≈ población extranjera residente en Chile (INE/SERMIG 2023)
const FOREIGN_NATIONALITY_WEIGHTS=[['VE',22],['PE',12],['CO',11],['HT',10],['BO',10],['AR',7],['EC',5],['CN',5],['BR',5],['US',5],['IT',4],['DE',4]];
const NATIONALITY_LABELS={
 CL:['CHILENO','CHILENA'],ES:['ESPAÑOL','ESPAÑOLA'],NO:['NORUEGO','NORUEGA'],VE:['VENEZOLANO','VENEZOLANA'],HT:['HAITIANO','HAITIANA'],
 AR:['ARGENTINO','ARGENTINA'],PE:['PERUANO','PERUANA'],CN:['CHINO','CHINA'],
 IT:['ITALIANO','ITALIANA'],DE:['ALEMÁN','ALEMANA'],BO:['BOLIVIANO','BOLIVIANA'],BR:['BRASILEÑO','BRASILEÑA'],US:['ESTADOUNIDENSE','ESTADOUNIDENSE'],CO:['COLOMBIANO','COLOMBIANA'],EC:['ECUATORIANO','ECUATORIANA']
};
const INTERNATIONAL_NAMES={
 VE:{m:['José','Alejandro','Andrés','Gabriel','Daniel','Miguel','Ángel','Leonardo','Carlos','Rafael'],f:['Génesis','Yulimar','Mariana','Daniela','Valeria','Camila','Andrea','Alejandra','Gabriela','Isabella'],last:['Hernández','Rodríguez','Márquez','Mendoza','Suárez','Rangel','Torrealba','Bolívar','González','Guevara']},
 HT:{m:['Jean','Emmanuel','Frantz','Michel','Wilner','Samuel','André','Patrick','Stevenson','Pierre'],f:['Marie','Nadège','Mireille','Carline','Stéphanie','Nathalie','Rose','Anaïse','Claudine','Esther'],last:['Joseph','Baptiste','Augustin','Jean','Louis','François','Pierre','Etienne','Charles','Desir']},
 AR:{m:['Lautaro','Tomás','Facundo','Santiago','Nicolás','Bruno','Joaquín','Martín','Agustín','Franco'],f:['Milagros','Agustina','Lucía','Florencia','Micaela','Julieta','Martina','Valentina','Pilar','Catalina'],last:['Fernández','Pereyra','Gómez','Sosa','Russo','Varela','Domínguez','López','Suárez','Álvarez']},
 PE:{m:['César','José','Luis','Ricardo','Jorge','Alonso','Kevin','Renato','Erick','Jean'],f:['Milagros','Fátima','Rosa','Marisol','Karla','Diana','Valeria','Rocío','Jimena','Lucía'],last:['Quispe','Huamán','Condori','Salazar','Mamani','Flores','Paredes','Chávez','Ramos','Valdivia']},
 CN:{m:['Wei','Ming','Jun','Tao','Jian','Hao','Cheng','Bo','Lei','Sheng'],f:['Mei','Yan','Jing','Li','Yue','Xia','Lin','Hui','Fang','Lan'],last:['Li','Wang','Zhang','Chen','Liu','Zhou','Lin','Huang','Xu','Wu']},
 IT:{m:['Marco','Luca','Matteo','Andrea','Giuseppe','Lorenzo','Davide','Francesco','Alessandro','Pietro'],f:['Giulia','Sofia','Chiara','Francesca','Alessia','Martina','Elena','Giorgia','Sara','Beatrice'],last:['Rossi','Bianchi','Ferrari','Romano','Ricci','Moretti','Greco','Colombo','Rinaldi','Costa']},
 BR:{m:['João','Pedro','Lucas','Gabriel','Mateus','Thiago','Rafael','Bruno','Caio','Felipe'],f:['Ana','Beatriz','Larissa','Juliana','Camila','Fernanda','Letícia','Mariana','Gabriela','Luana'],last:['Silva','Santos','Oliveira','Souza','Pereira','Lima','Ferreira','Costa','Rodrigues','Almeida']},
 US:{m:['James','Michael','Ethan','Tyler','Jacob','Ryan','Caleb','Logan','Dylan','Nathan'],f:['Emily','Madison','Ashley','Hannah','Megan','Taylor','Olivia','Abigail','Lauren','Grace'],last:['Smith','Johnson','Brown','Miller','Davis','Wilson','Anderson','Taylor','Moore','Clark']},
 CO:{m:['Juan','Santiago','Andrés','Camilo','Sebastián','Mateo','Jhon','Duván','Alejandro','Wilmer'],f:['Valentina','Luisa','Yuliana','Daniela','Karen','Paola','Sofía','Natalia','Marcela','Jessica'],last:['Rodríguez','Gómez','Martínez','Ramírez','Restrepo','Ospina','Cardona','Mosquera','Cuéllar','Salazar']},
 EC:{m:['Byron','Wilson','Jonathan','Kevin','Carlos','Luis','Nelson','Édison','Segundo','Fabricio'],f:['Daniela','Mónica','Viviana','Rosa','Gabriela','Jessenia','Karina','Diana','Mayra','Lorena'],last:['Cevallos','Zambrano','Toapanta','Quishpe','Paredes','Lema','Minda','Villacís','Loor','Chávez']},
 BO:{m:['Wálter','Edwin','Freddy','Limbert','Marcelo','Remberto','Cristian','Gróver','Rolando','Ayrton'],f:['Roxana','Nilda','Maribel','Jhenny','Karina','Delia','Rosmery','Ximena','Lourdes','Brenda'],last:['Mamani','Choque','Quispe','Condori','Flores','Rojas','Vargas','Gutiérrez','Apaza','Colque']},
 DE:{m:['Lukas','Jonas','Felix','Leon','Maximilian','Paul','Johannes','Moritz','Lennart','Florian'],f:['Anna','Lena','Julia','Clara','Mia','Lea','Sophia','Hanna','Johanna','Emilia'],last:['Müller','Schneider','Fischer','Weber','Becker','Hoffmann','Schäfer','Koch','Bauer','Wagner']}
};
const INTERNATIONAL_SPRITES={female:[0,3,6,9],male:[1,2,5]};
function chooseNationality(weights=FOREIGN_NATIONALITY_WEIGHTS){
 const draw=Math.random();
 if(draw>=FOREIGN_PATIENT_CHANCE)return 'CL';
 const total=weights.reduce((sum,[,weight])=>sum+weight,0);
 let roll=draw/FOREIGN_PATIENT_CHANCE*total;
 for(const [code,weight] of weights){
  if(roll<weight)return code;
  roll-=weight;
 }
 return weights[weights.length-1][0];
}
function countryLabel(p){const pair=NATIONALITY_LABELS[p?.nationalityCode||'CL']||NATIONALITY_LABELS.CL;return pair[p?.face==='female'?1:0]}
function internationalName(code,face,usedNames){
 const pool=INTERNATIONAL_NAMES[code];if(!pool)return null;
 const first=face==='female'?pool.f:pool.m;
 for(let k=0;k<180;k++){
  const f=first[Math.floor(Math.random()*first.length)],last=pool.last[Math.floor(Math.random()*pool.last.length)];
  const display=code==='CN'?`${last} ${f}`:`${f} ${last}`;
  if(!usedNames.includes(display))return {display,first:f,last};
 }
 const serial=game?.day||1;let f=first[serial%first.length],last=pool.last[(serial+3)%pool.last.length];
 return {display:`${code==='CN'?last+' '+f:f+' '+last} ${serial}`,first:f,last};
}
const CHINESE_PATIENT_NAMES=['Li Wei','Wang Ming','Zhang Lei','Chen Hui','Liu Yan','Zhou Jun','Lin Mei','Huang Tao','Xu Jian','Wu Wen'];
const VISUAL_POOL_SIZE=160; // gender-separated slots among 320 sprite resources
function variedPatientName(gender,defaultName,kind){
 if(kind==='specialCarlos')return 'Carlos Neira Ibacache';
 const used=game.usedIdentityNames||[];
 if(kind==='chinese'){
  const available=CHINESE_PATIENT_NAMES.filter(x=>!used.includes(x));
  if(available.length)return available[Math.floor(Math.random()*available.length)];
 }
 const first=gender==='male'?FIRST_NAMES_M:FIRST_NAMES_F;
 const names=[];
 for(let a=0;a<first.length;a++)for(let b=0;b<LAST_NAMES.length;b++)names.push(first[a]+' '+LAST_NAMES[b]);
 const candidates=names.filter(x=>!used.includes(x));
 if(!candidates.length)return `${defaultName} #${game.day}-${game.patients?.length||0}`;
 return candidates[Math.floor(Math.random()*candidates.length)];
}
const CAST600=((list)=>{const out=[];for(const r of list)out[r.id]=r;return out})([{"id":600,"country":"CL","sex":"M","name":"Joaquín Mella Saavedra","first":"Joaquín","surname":"Mella","age":27,"birthDate":"12/03/1999","noVariants":true},{"id":601,"country":"CL","sex":"F","name":"Francisca Millaqueo Vargas","first":"Francisca","surname":"Millaqueo","age":38,"birthDate":"22/07/1988","noVariants":true},{"id":602,"country":"CL","sex":"M","name":"Solomeo Paredes Altas","first":"Solomeo","surname":"Paredes","age":79,"birthDate":"05/05/1947","noVariants":true},{"id":603,"country":"CL","sex":"F","name":"Hortensia Barrientos Lagos","first":"Hortensia","surname":"Barrientos","age":73,"birthDate":"18/09/1953","noVariants":true},{"id":604,"country":"CL","sex":"M","name":"Rodrigo Zúñiga Cárcamo","first":"Rodrigo","surname":"Zúñiga","age":47,"birthDate":"03/02/1979","noVariants":true},{"id":605,"country":"CL","sex":"F","name":"Catalina Antilef Pizarro","first":"Catalina","surname":"Antilef","age":23,"birthDate":"27/08/2003","noVariants":true},{"id":606,"country":"CL","sex":"F","name":"Marcela Huenchumilla Reyes","first":"Marcela","surname":"Huenchumilla","age":44,"birthDate":"14/06/1982","noVariants":true},{"id":607,"country":"CL","sex":"M","name":"Eliseo Cárdenas Maldonado","first":"Eliseo","surname":"Cárdenas","age":63,"birthDate":"09/01/1963","noVariants":true},{"id":608,"country":"CL","sex":"M","name":"Segundo Aravena Navarrete","first":"Segundo","surname":"Aravena","age":55,"birthDate":"30/10/1971","noVariants":true},{"id":609,"country":"CL","sex":"F","name":"Gladys Carrasco Venegas","first":"Gladys","surname":"Carrasco","age":58,"birthDate":"11/04/1968","noVariants":true},{"id":610,"country":"CL","sex":"M","name":"Aurelio Bahamondes Rojas","first":"Aurelio","surname":"Bahamondes","age":72,"birthDate":"06/08/1954","noVariants":true},{"id":611,"country":"CL","sex":"M","name":"Vicente Araya Lillo","first":"Vicente","surname":"Araya","age":24,"birthDate":"14/05/2002","noVariants":true},{"id":612,"country":"CL","sex":"F","name":"Berta Alvarado Quinteros","first":"Berta","surname":"Alvarado","age":66,"birthDate":"23/02/1960","noVariants":true},{"id":613,"country":"CL","sex":"F","name":"Constanza Painemil Ibarra","first":"Constanza","surname":"Painemil","age":26,"birthDate":"08/10/2000","noVariants":true},{"id":614,"country":"CL","sex":"F","name":"Verónica Sepúlveda Lira","first":"Verónica","surname":"Sepúlveda","age":48,"birthDate":"19/06/1978","noVariants":true},{"id":615,"country":"CL","sex":"M","name":"Hernán Valdebenito Cortés","first":"Hernán","surname":"Valdebenito","age":64,"birthDate":"17/03/1962","noVariants":true},{"id":616,"country":"CL","sex":"F","name":"Fernanda Lincoleo Bravo","first":"Fernanda","surname":"Lincoleo","age":29,"birthDate":"25/09/1997","noVariants":true},{"id":617,"country":"CL","sex":"F","name":"Paola Retamal Escobar","first":"Paola","surname":"Retamal","age":41,"birthDate":"12/01/1985","noVariants":true},{"id":618,"country":"CL","sex":"M","name":"Cristóbal Urrutia Mansilla","first":"Cristóbal","surname":"Urrutia","age":33,"birthDate":"07/07/1993","noVariants":true},{"id":619,"country":"CL","sex":"M","name":"Mauricio Catrileo Fuentealba","first":"Mauricio","surname":"Catrileo","age":41,"birthDate":"30/03/1985","noVariants":true},{"id":620,"country":"CL","sex":"M","name":"Brayan Salazar Muñoz","first":"Brayan","surname":"Salazar","age":26,"birthDate":"21/04/2000","noVariants":true},{"id":621,"country":"CL","sex":"M","name":"Anselmo Quilodrán Pinto","first":"Anselmo","surname":"Quilodrán","age":76,"birthDate":"15/10/1950","noVariants":true},{"id":622,"country":"CL","sex":"F","name":"Mirta Cabrera Tobar","first":"Mirta","surname":"Cabrera","age":46,"birthDate":"04/11/1980","noVariants":true},{"id":623,"country":"CL","sex":"F","name":"Ximena Larraín Vergara","first":"Ximena","surname":"Larraín","age":67,"birthDate":"28/08/1959","noVariants":true},{"id":624,"country":"CL","sex":"F","name":"Javiera Millanao Soto","first":"Javiera","surname":"Millanao","age":28,"birthDate":"09/02/1998","noVariants":true},{"id":625,"country":"CL","sex":"F","name":"Soledad Navarro Paillalef","first":"Soledad","surname":"Navarro","age":54,"birthDate":"03/09/1972","noVariants":true},{"id":626,"country":"CL","sex":"M","name":"Óscar Hidalgo Campos","first":"Óscar","surname":"Hidalgo","age":46,"birthDate":"18/05/1980","noVariants":true,"special":true},{"id":627,"country":"CL","sex":"M","name":"Rafael Quintul Núñez","first":"Rafael","surname":"Quintul","age":31,"birthDate":"11/06/1995","noVariants":true},{"id":628,"country":"CL","sex":"F","name":"Elba Rivas Gallardo","first":"Elba","surname":"Rivas","age":58,"birthDate":"29/01/1968","noVariants":true},{"id":629,"country":"CL","sex":"M","name":"Ricardo Ossandón Beltrán","first":"Ricardo","surname":"Ossandón","age":57,"birthDate":"22/04/1969","noVariants":true},{"id":630,"country":"CL","sex":"F","name":"Eulalia Cifuentes Marín","first":"Eulalia","surname":"Cifuentes","age":84,"birthDate":"09/03/1942","noVariants":true},{"id":631,"country":"CL","sex":"F","name":"Rosario Calfunao Torres","first":"Rosario","surname":"Calfunao","age":52,"birthDate":"16/07/1974","noVariants":true},{"id":632,"country":"CL","sex":"M","name":"Sebastián Fuenzalida Pavez","first":"Sebastián","surname":"Fuenzalida","age":38,"birthDate":"27/02/1988","noVariants":true},{"id":633,"country":"CL","sex":"M","name":"Diego Tapia Sandoval","first":"Diego","surname":"Tapia","age":23,"birthDate":"05/09/2003","noVariants":true},{"id":634,"country":"CL","sex":"M","name":"Nicolás Valenzuela Brito","first":"Nicolás","surname":"Valenzuela","age":34,"birthDate":"30/10/1992","noVariants":true},{"id":635,"country":"CL","sex":"F","name":"Antonia Quezada Lefián","first":"Antonia","surname":"Quezada","age":23,"birthDate":"12/04/2003","noVariants":true},{"id":636,"country":"CL","sex":"F","name":"Ruth Mondaca Saldívar","first":"Ruth","surname":"Mondaca","age":49,"birthDate":"08/02/1977","noVariants":true},{"id":637,"country":"CL","sex":"M","name":"Armando Opazo Sepúlveda","first":"Armando","surname":"Opazo","age":79,"birthDate":"21/06/1947","noVariants":true},{"id":638,"country":"CL","sex":"F","name":"Lorena Escalona Pardo","first":"Lorena","surname":"Escalona","age":53,"birthDate":"17/05/1973","noVariants":true},{"id":639,"country":"CL","sex":"M","name":"Heriberto Lagos Vidal","first":"Heriberto","surname":"Lagos","age":58,"birthDate":"14/08/1968","noVariants":true},{"id":640,"country":"CL","sex":"F","name":"Yasna Carrasco Opazo","first":"Yasna","surname":"Carrasco","age":44,"birthDate":"03/12/1982","noVariants":true},{"id":641,"country":"CL","sex":"M","name":"Hernán Zúñiga Pizarro","first":"Hernán","surname":"Zúñiga","age":65,"birthDate":"09/03/1961","noVariants":true,"special":true},{"id":642,"country":"CL","sex":"M","name":"Gustavo Barría Millar","first":"Gustavo","surname":"Barría","age":52,"birthDate":"23/11/1974","noVariants":true},{"id":643,"country":"CL","sex":"F","name":"Camila Araneda Ibarra","first":"Camila","surname":"Araneda","age":42,"birthDate":"07/10/1984","noVariants":true},{"id":644,"country":"CL","sex":"M","name":"Segundo Villablanca Toro","first":"Segundo","surname":"Villablanca","age":62,"birthDate":"12/01/1964","noVariants":true},{"id":645,"country":"CL","sex":"F","name":"Gladys Montecinos Rojas","first":"Gladys","surname":"Montecinos","age":66,"birthDate":"25/05/1960","noVariants":true},{"id":646,"country":"CL","sex":"F","name":"Javiera Soto Millaray","first":"Javiera","surname":"Soto","age":30,"birthDate":"19/08/1996","noVariants":true},{"id":647,"country":"CL","sex":"M","name":"Benjamín Hidalgo Carrasco","first":"Benjamín","surname":"Hidalgo","age":17,"birthDate":"09/09/2009","noVariants":true,"minorOnly":true},{"id":648,"country":"CL","sex":"F","name":"Clarisa Antilef Rojas","first":"Clarisa","surname":"Antilef","age":62,"birthDate":"14/04/1964","noVariants":true,"special":true},{"id":649,"country":"CL","sex":"M","name":"Eliseo Quintrel Sandoval","first":"Eliseo","surname":"Quintrel","age":82,"birthDate":"03/10/1944","noVariants":true,"special":true},{"id":650,"country":"CL","sex":"M","name":"Aurelio Zúñiga Painemal","first":"Aurelio","surname":"Zúñiga","age":65,"birthDate":"01/01/1961","noVariants":true},{"id":651,"country":"CL","sex":"F","name":"Marcela Villalobos Ortúzar","first":"Marcela","surname":"Villalobos","age":47,"birthDate":"08/06/1979","noVariants":true},{"id":652,"country":"CL","sex":"M","name":"Cristóbal Henríquez Lira","first":"Cristóbal","surname":"Henríquez","age":23,"birthDate":"15/02/2003","noVariants":true},{"id":653,"country":"CL","sex":"F","name":"Gladys Aguilera Montecinos","first":"Gladys","surname":"Aguilera","age":68,"birthDate":"22/07/1958","noVariants":true},{"id":654,"country":"CL","sex":"M","name":"Rigoberto Cabrera Troncoso","first":"Rigoberto","surname":"Cabrera","age":38,"birthDate":"02/03/1988","noVariants":true},{"id":655,"country":"CL","sex":"F","name":"Antonella Figueroa Bravo","first":"Antonella","surname":"Figueroa","age":20,"birthDate":"09/08/2006","noVariants":true},{"id":656,"country":"CL","sex":"M","name":"Eugenio Barrientos Tolosa","first":"Eugenio","surname":"Barrientos","age":83,"birthDate":"16/04/1943","noVariants":true},{"id":657,"country":"CL","sex":"F","name":"Katherine Lobos Pizarro","first":"Katherine","surname":"Lobos","age":35,"birthDate":"23/09/1991","noVariants":true},{"id":658,"country":"CL","sex":"M","name":"Ernesto Vásquez Hidalgo","first":"Ernesto","surname":"Vásquez","age":56,"birthDate":"03/05/1970","noVariants":true},{"id":659,"country":"CL","sex":"F","name":"Nancy Maldonado Reveco","first":"Nancy","surname":"Maldonado","age":59,"birthDate":"10/01/1967","noVariants":true},{"id":660,"country":"CL","sex":"M","name":"Maximiliano Olivares Zamora","first":"Maximiliano","surname":"Olivares","age":25,"birthDate":"17/06/2001","noVariants":true},{"id":661,"country":"CL","sex":"F","name":"Constanza Elgueta Bustos","first":"Constanza","surname":"Elgueta","age":28,"birthDate":"24/02/1998","noVariants":true},{"id":662,"country":"CL","sex":"M","name":"Juan Carlos Contreras Pino","first":"Juan Carlos","surname":"Contreras","age":44,"birthDate":"04/07/1982","noVariants":true},{"id":663,"country":"CL","sex":"F","name":"Berta Riveros Cáceres","first":"Berta","surname":"Riveros","age":76,"birthDate":"11/03/1950","noVariants":true},{"id":664,"country":"CL","sex":"M","name":"Bastián Orellana Muñoz","first":"Bastián","surname":"Orellana","age":19,"birthDate":"18/08/2007","noVariants":true},{"id":665,"country":"CL","sex":"F","name":"Paola Escobar Fuentealba","first":"Paola","surname":"Escobar","age":42,"birthDate":"25/04/1984","noVariants":true},{"id":666,"country":"CL","sex":"M","name":"Hugo Valenzuela Cifuentes","first":"Hugo","surname":"Valenzuela","age":63,"birthDate":"05/09/1963","noVariants":true},{"id":667,"country":"CL","sex":"F","name":"Fernanda Jiménez Parra","first":"Fernanda","surname":"Jiménez","age":22,"birthDate":"12/05/2004","noVariants":true},{"id":668,"country":"CL","sex":"M","name":"Rodolfo Aedo Casanova","first":"Rodolfo","surname":"Aedo","age":49,"birthDate":"19/01/1977","noVariants":true},{"id":669,"country":"CL","sex":"F","name":"Valeska Naranjo Sáez","first":"Valeska","surname":"Naranjo","age":32,"birthDate":"26/06/1994","noVariants":true},{"id":670,"country":"CL","sex":"M","name":"Ismael Toledo Carvajal","first":"Ismael","surname":"Toledo","age":72,"birthDate":"06/02/1954","noVariants":true},{"id":671,"country":"CL","sex":"F","name":"Javiera Loyola Mansilla","first":"Javiera","surname":"Loyola","age":27,"birthDate":"13/07/1999","noVariants":true},{"id":672,"country":"CL","sex":"M","name":"Álvaro Bascuñán Ríos","first":"Álvaro","surname":"Bascuñán","age":34,"birthDate":"20/03/1992","noVariants":true},{"id":673,"country":"CL","sex":"F","name":"Ruth Mondaca Vidal","first":"Ruth","surname":"Mondaca","age":66,"birthDate":"27/08/1960","noVariants":true},{"id":674,"country":"CL","sex":"M","name":"Armando Tapia Ugarte","first":"Armando","surname":"Tapia","age":58,"birthDate":"07/04/1968","noVariants":true},{"id":675,"country":"CL","sex":"F","name":"Daniela Cárcamo Poblete","first":"Daniela","surname":"Cárcamo","age":39,"birthDate":"14/09/1987","noVariants":true},{"id":676,"country":"CL","sex":"M","name":"Pablo Millar Sanhueza","first":"Pablo","surname":"Millar","age":30,"birthDate":"21/05/1996","noVariants":true},{"id":677,"country":"CL","sex":"F","name":"Soledad Echeverría Lazo","first":"Soledad","surname":"Echeverría","age":54,"birthDate":"01/01/1972","noVariants":true},{"id":678,"country":"CL","sex":"M","name":"Oswaldo Cortés Zambrano","first":"Oswaldo","surname":"Cortés","age":45,"birthDate":"08/06/1981","noVariants":true},{"id":679,"country":"CL","sex":"F","name":"Eliana Gallardo Cornejo","first":"Eliana","surname":"Gallardo","age":81,"birthDate":"15/02/1945","noVariants":true},{"id":680,"country":"PE","sex":"M","name":"César Mendoza Quispe","first":"César","surname":"Mendoza","age":37,"birthDate":"22/07/1989","noVariants":true},{"id":681,"country":"BO","sex":"M","name":"Wálter Mamani Choque","first":"Wálter","surname":"Mamani","age":46,"birthDate":"02/03/1980","noVariants":true},{"id":682,"country":"IT","sex":"M","name":"Stefano Conti Ferretti","first":"Stefano","surname":"Conti","age":55,"birthDate":"09/08/1971","noVariants":true},{"id":683,"country":"AR","sex":"M","name":"Gonzalo Benítez Ocampo","first":"Gonzalo","surname":"Benítez","age":29,"birthDate":"16/04/1997","noVariants":true},{"id":684,"country":"CL","sex":"F","name":"Camila Zapata Rebolledo","first":"Camila","surname":"Zapata","age":24,"birthDate":"23/09/2002","noVariants":true},{"id":685,"country":"CL","sex":"M","name":"Osvaldo Pérez Guzmán","first":"Osvaldo","surname":"Pérez","age":69,"birthDate":"03/05/1957","noVariants":true},{"id":686,"country":"CL","sex":"F","name":"Mirta Cabezas Lagos","first":"Mirta","surname":"Cabezas","age":61,"birthDate":"10/01/1965","noVariants":true},{"id":687,"country":"CL","sex":"M","name":"Ignacio Bahamondes Arce","first":"Ignacio","surname":"Bahamondes","age":21,"birthDate":"17/06/2005","noVariants":true},{"id":688,"country":"CL","sex":"F","name":"Karen Yáñez Mardones","first":"Karen","surname":"Yáñez","age":33,"birthDate":"24/02/1993","noVariants":true},{"id":689,"country":"CL","sex":"F","name":"Lorena Sepúlveda Gatica","first":"Lorena","surname":"Sepúlveda","age":50,"birthDate":"04/07/1976","noVariants":true},{"id":690,"country":"BO","sex":"M","name":"Wálter Mamani Choque","first":"Wálter","surname":"Mamani","age":46,"birthDate":"02/03/1980","noVariants":true,"lookalikeOf":681},{"id":691,"country":"IT","sex":"M","name":"Stefano Conti Ferretti","first":"Stefano","surname":"Conti","age":55,"birthDate":"09/08/1971","noVariants":true,"lookalikeOf":682},{"id":692,"country":"CL","sex":"F","name":"Karen Yáñez Mardones","first":"Karen","surname":"Yáñez","age":33,"birthDate":"24/02/1993","noVariants":true,"lookalikeOf":688},{"id":693,"country":"CL","sex":"M","name":"Armando Tapia Ugarte","first":"Armando","surname":"Tapia","age":58,"birthDate":"07/04/1968","noVariants":true,"lookalikeOf":674},{"id":694,"country":"CL","sex":"M","name":"Oswaldo Cortés Zambrano","first":"Oswaldo","surname":"Cortés","age":45,"birthDate":"08/06/1981","noVariants":true,"lookalikeOf":678},{"id":695,"country":"CL","sex":"F","name":"Antonella Figueroa Bravo","first":"Antonella","surname":"Figueroa","age":20,"birthDate":"09/08/2006","noVariants":true,"lookalikeOf":655},{"id":696,"country":"CL","sex":"M","name":"Ernesto Vásquez Hidalgo","first":"Ernesto","surname":"Vásquez","age":56,"birthDate":"03/05/1970","noVariants":true,"lookalikeOf":658},{"id":697,"country":"AR","sex":"M","name":"Gonzalo Benítez Ocampo","first":"Gonzalo","surname":"Benítez","age":29,"birthDate":"16/04/1997","noVariants":true,"lookalikeOf":683},{"id":698,"country":"CL","sex":"F","name":"Eliana Gallardo Cornejo","first":"Eliana","surname":"Gallardo","age":81,"birthDate":"15/02/1945","noVariants":true,"lookalikeOf":679},{"id":699,"country":"CL","sex":"F","name":"Camila Zapata Rebolledo","first":"Camila","surname":"Zapata","age":24,"birthDate":"23/09/2002","noVariants":true,"lookalikeOf":684},{"id":700,"country":"CL","sex":"M","name":"Severino Catrileo Huenchuñir","first":"Severino","surname":"Catrileo","age":70,"birthDate":"01/01/1956","noVariants":true},{"id":701,"country":"CL","sex":"F","name":"Amalia Donoso Ibarra","first":"Amalia","surname":"Donoso","age":38,"birthDate":"08/06/1988","noVariants":true},{"id":702,"country":"CL","sex":"M","name":"Eduardo Bahamondes Salas","first":"Eduardo","surname":"Bahamondes","age":24,"birthDate":"15/02/2002","noVariants":true},{"id":703,"country":"CL","sex":"F","name":"Berta Quispe Araya","first":"Berta","surname":"Quispe","age":52,"birthDate":"22/07/1974","noVariants":true},{"id":704,"country":"CL","sex":"M","name":"Basilio Mena Cortés","first":"Basilio","surname":"Mena","age":62,"birthDate":"02/03/1964","noVariants":true},{"id":705,"country":"CL","sex":"F","name":"Lidia Aravena Soto","first":"Lidia","surname":"Aravena","age":26,"birthDate":"09/08/2000","noVariants":true},{"id":706,"country":"CL","sex":"M","name":"Nicanor Leiva Fierro","first":"Nicanor","surname":"Leiva","age":32,"birthDate":"16/04/1994","noVariants":true},{"id":707,"country":"CL","sex":"F","name":"Rosalía Bustos Mella","first":"Rosalía","surname":"Bustos","age":85,"birthDate":"23/09/1941","noVariants":true},{"id":708,"country":"CL","sex":"M","name":"Teodoro Pinto Vergara","first":"Teodoro","surname":"Pinto","age":60,"birthDate":"03/05/1966","noVariants":true},{"id":709,"country":"CL","sex":"F","name":"Silvana Retamal Duarte","first":"Silvana","surname":"Retamal","age":26,"birthDate":"10/01/2000","noVariants":true},{"id":710,"country":"CL","sex":"M","name":"Adolfo Sepúlveda Opazo","first":"Adolfo","surname":"Sepúlveda","age":82,"birthDate":"17/06/1944","noVariants":true},{"id":711,"country":"CL","sex":"F","name":"Fresia Nahuel Colipí","first":"Fresia","surname":"Nahuel","age":30,"birthDate":"24/02/1996","noVariants":true},{"id":712,"country":"CL","sex":"M","name":"Heliodoro Sáez Burgos","first":"Heliodoro","surname":"Sáez","age":47,"birthDate":"04/07/1979","noVariants":true},{"id":713,"country":"CL","sex":"F","name":"Azul Pezoa Navarrete","first":"Azul","surname":"Pezoa","age":40,"birthDate":"11/03/1986","noVariants":true},{"id":714,"country":"CL","sex":"M","name":"Raimundo Colipán Llanquileo","first":"Raimundo","surname":"Colipán","age":22,"birthDate":"18/08/2004","noVariants":true},{"id":715,"country":"CL","sex":"F","name":"Edelmira Fuentes Rojas","first":"Edelmira","surname":"Fuentes","age":70,"birthDate":"25/04/1956","noVariants":true},{"id":716,"country":"CL","sex":"M","name":"Dionisio Correa Almonacid","first":"Dionisio","surname":"Correa","age":45,"birthDate":"05/09/1981","noVariants":true},{"id":717,"country":"CL","sex":"F","name":"Maira Antileo Paillalef","first":"Maira","surname":"Antileo","age":33,"birthDate":"12/05/1993","noVariants":true},{"id":718,"country":"CL","sex":"M","name":"Flavio Zúñiga Becerra","first":"Flavio","surname":"Zúñiga","age":19,"birthDate":"19/01/2007","noVariants":true},{"id":719,"country":"CL","sex":"F","name":"Candelaria Poblete Gómez","first":"Candelaria","surname":"Poblete","age":64,"birthDate":"26/06/1962","noVariants":true},{"id":720,"country":"CL","sex":"M","name":"Nelson Calquín Maldonado","first":"Nelson","surname":"Calquín","age":37,"birthDate":"06/02/1989","noVariants":true},{"id":721,"country":"CL","sex":"F","name":"Emiliana Vera Quintana","first":"Emiliana","surname":"Vera","age":80,"birthDate":"13/07/1946","noVariants":true},{"id":722,"country":"CL","sex":"M","name":"Salvador Barros Lizama","first":"Salvador","surname":"Barros","age":36,"birthDate":"20/03/1990","noVariants":true},{"id":723,"country":"CL","sex":"F","name":"Eluney Huenchul Marín","first":"Eluney","surname":"Huenchul","age":24,"birthDate":"27/08/2002","noVariants":true},{"id":724,"country":"CL","sex":"M","name":"Ruperto Silva Meza","first":"Ruperto","surname":"Silva","age":74,"birthDate":"07/04/1952","noVariants":true},{"id":725,"country":"CL","sex":"F","name":"Dafne Marchant Ojeda","first":"Dafne","surname":"Marchant","age":27,"birthDate":"14/09/1999","noVariants":true},{"id":726,"country":"CL","sex":"M","name":"Braulio Moraga Pavez","first":"Braulio","surname":"Moraga","age":63,"birthDate":"21/05/1963","noVariants":true},{"id":727,"country":"CL","sex":"F","name":"Deyanira Lagos Castañeda","first":"Deyanira","surname":"Lagos","age":55,"birthDate":"01/01/1971","noVariants":true},{"id":728,"country":"CL","sex":"M","name":"Gualberto Tapia Rivera","first":"Gualberto","surname":"Tapia","age":46,"birthDate":"08/06/1980","noVariants":true},{"id":729,"country":"CL","sex":"F","name":"Luzmila Choque Flores","first":"Luzmila","surname":"Choque","age":58,"birthDate":"15/02/1968","noVariants":true},{"id":730,"country":"CL","sex":"M","name":"Yerko Palma Urrutia","first":"Yerko","surname":"Palma","age":24,"birthDate":"22/07/2002","noVariants":true},{"id":731,"country":"CL","sex":"F","name":"Teresa Cifuentes Aguirre","first":"Teresa","surname":"Cifuentes","age":72,"birthDate":"02/03/1954","noVariants":true},{"id":732,"country":"BO","sex":"M","name":"Néstor Condori Mamani","first":"Néstor","surname":"Condori","age":41,"birthDate":"09/08/1985","noVariants":true},{"id":733,"country":"AR","sex":"M","name":"Matías Ferreyra Domínguez","first":"Matías","surname":"Ferreyra","age":33,"birthDate":"16/04/1993","noVariants":true},{"id":734,"country":"PE","sex":"F","name":"Rosa Huamán Chávez","first":"Rosa","surname":"Huamán","age":60,"birthDate":"23/09/1966","noVariants":true},{"id":735,"country":"DE","sex":"F","name":"Anke Keller Schneider","first":"Anke","surname":"Keller","age":48,"birthDate":"03/05/1978","noVariants":true},{"id":736,"country":"IT","sex":"M","name":"Gianni Ferraro Colombo","first":"Gianni","surname":"Ferraro","age":68,"birthDate":"10/01/1958","noVariants":true},{"id":737,"country":"HT","sex":"F","name":"Mireille Desrosiers Jean-Baptiste","first":"Mireille","surname":"Desrosiers","age":31,"birthDate":"17/06/1995","noVariants":true},{"id":738,"country":"VE","sex":"M","name":"Edwin Colmenares Rondón","first":"Edwin","surname":"Colmenares","age":23,"birthDate":"24/02/2003","noVariants":true},{"id":739,"country":"CN","sex":"F","name":"Zhang Lan","first":"Lan","surname":"Zhang","age":70,"birthDate":"04/07/1956","noVariants":true},{"id":740,"country":"CL","sex":"M","name":"Severino Catrileo Huenchuñir","first":"Severino","surname":"Catrileo","age":70,"birthDate":"01/01/1956","noVariants":true,"lookalikeOf":700},{"id":741,"country":"CL","sex":"F","name":"Amalia Donoso Ibarra","first":"Amalia","surname":"Donoso","age":38,"birthDate":"08/06/1988","noVariants":true,"lookalikeOf":701},{"id":742,"country":"CL","sex":"M","name":"Eduardo Bahamondes Salas","first":"Eduardo","surname":"Bahamondes","age":24,"birthDate":"15/02/2002","noVariants":true,"lookalikeOf":702},{"id":743,"country":"CL","sex":"F","name":"Berta Quispe Araya","first":"Berta","surname":"Quispe","age":52,"birthDate":"22/07/1974","noVariants":true,"lookalikeOf":703},{"id":744,"country":"CL","sex":"M","name":"Basilio Mena Cortés","first":"Basilio","surname":"Mena","age":62,"birthDate":"02/03/1964","noVariants":true,"lookalikeOf":704},{"id":745,"country":"CL","sex":"F","name":"Lidia Aravena Soto","first":"Lidia","surname":"Aravena","age":26,"birthDate":"09/08/2000","noVariants":true,"lookalikeOf":705},{"id":746,"country":"CL","sex":"M","name":"Nicanor Leiva Fierro","first":"Nicanor","surname":"Leiva","age":32,"birthDate":"16/04/1994","noVariants":true,"lookalikeOf":706},{"id":747,"country":"CL","sex":"F","name":"Rosalía Bustos Mella","first":"Rosalía","surname":"Bustos","age":85,"birthDate":"23/09/1941","noVariants":true,"lookalikeOf":707},{"id":748,"country":"CL","sex":"M","name":"Teodoro Pinto Vergara","first":"Teodoro","surname":"Pinto","age":60,"birthDate":"03/05/1966","noVariants":true,"lookalikeOf":708},{"id":749,"country":"CL","sex":"F","name":"Silvana Retamal Duarte","first":"Silvana","surname":"Retamal","age":26,"birthDate":"10/01/2000","noVariants":true,"lookalikeOf":709},{"id":750,"country":"CL","sex":"M","name":"Anselmo Valenzuela Pizarro","first":"Anselmo","surname":"Valenzuela","age":62,"birthDate":"01/01/1964","noVariants":true},{"id":751,"country":"CL","sex":"F","name":"Ofelia Vidal Carrillo","first":"Ofelia","surname":"Vidal","age":55,"birthDate":"08/06/1971","noVariants":true},{"id":752,"country":"CL","sex":"M","name":"Isidro Oyarzún Barría","first":"Isidro","surname":"Oyarzún","age":52,"birthDate":"15/02/1974","noVariants":true},{"id":753,"country":"CL","sex":"F","name":"Jimena Carvajal Tobar","first":"Jimena","surname":"Carvajal","age":70,"birthDate":"22/07/1956","noVariants":true},{"id":754,"country":"CL","sex":"M","name":"Waldo Contreras Lara","first":"Waldo","surname":"Contreras","age":20,"birthDate":"02/03/2006","noVariants":true},{"id":755,"country":"CL","sex":"F","name":"Tamara Arriagada Muñoz","first":"Tamara","surname":"Arriagada","age":50,"birthDate":"09/08/1976","noVariants":true},{"id":756,"country":"CL","sex":"M","name":"Efraín Troncoso Silva","first":"Efraín","surname":"Troncoso","age":48,"birthDate":"16/04/1978","noVariants":true},{"id":757,"country":"CL","sex":"F","name":"Margarita Melillán Peña","first":"Margarita","surname":"Melillán","age":40,"birthDate":"23/09/1986","noVariants":true},{"id":758,"country":"CL","sex":"M","name":"Ulises Sanhueza Ríos","first":"Ulises","surname":"Sanhueza","age":45,"birthDate":"03/05/1981","noVariants":true},{"id":759,"country":"CL","sex":"F","name":"Isabel Godoy Cáceres","first":"Isabel","surname":"Godoy","age":35,"birthDate":"10/01/1991","noVariants":true},{"id":760,"country":"CL","sex":"M","name":"Ariel Loncopán Trecaman","first":"Ariel","surname":"Loncopán","age":22,"birthDate":"17/06/2004","noVariants":true},{"id":761,"country":"CL","sex":"F","name":"Ximena Monsalve Toro","first":"Ximena","surname":"Monsalve","age":50,"birthDate":"24/02/1976","noVariants":true},{"id":762,"country":"CL","sex":"M","name":"Gaspar Venegas Henríquez","first":"Gaspar","surname":"Venegas","age":50,"birthDate":"04/07/1976","noVariants":true},{"id":763,"country":"CL","sex":"F","name":"Clara Huenchumán Ayala","first":"Clara","surname":"Huenchumán","age":55,"birthDate":"11/03/1971","noVariants":true},{"id":764,"country":"CL","sex":"M","name":"Rodrigo Quezada Bravo","first":"Rodrigo","surname":"Quezada","age":21,"birthDate":"18/08/2005","noVariants":true},{"id":765,"country":"CL","sex":"F","name":"Fernanda Espinoza Lobos","first":"Fernanda","surname":"Espinoza","age":50,"birthDate":"25/04/1976","noVariants":true},{"id":766,"country":"CL","sex":"M","name":"Demetrio Varela Ponce","first":"Demetrio","surname":"Varela","age":62,"birthDate":"05/09/1964","noVariants":true},{"id":767,"country":"CL","sex":"F","name":"Olivia Inostroza Neira","first":"Olivia","surname":"Inostroza","age":30,"birthDate":"12/05/1996","noVariants":true},{"id":768,"country":"CL","sex":"M","name":"Óscar Aillapán Reyes","first":"Óscar","surname":"Aillapán","age":48,"birthDate":"19/01/1978","noVariants":true},{"id":769,"country":"CL","sex":"F","name":"Lorena Escobar Valdés","first":"Lorena","surname":"Escobar","age":52,"birthDate":"26/06/1974","noVariants":true},{"id":770,"country":"CL","sex":"M","name":"Claudio Riquelme Toledo","first":"Claudio","surname":"Riquelme","age":52,"birthDate":"06/02/1974","noVariants":true},{"id":771,"country":"CL","sex":"F","name":"Amanda Quilaqueo Salazar","first":"Amanda","surname":"Quilaqueo","age":35,"birthDate":"13/07/1991","noVariants":true},{"id":772,"country":"CL","sex":"M","name":"Alonso Queupul Gallardo","first":"Alonso","surname":"Queupul","age":28,"birthDate":"20/03/1998","noVariants":true},{"id":773,"country":"CL","sex":"F","name":"Elvira Maturana Pinochet","first":"Elvira","surname":"Maturana","age":68,"birthDate":"27/08/1958","noVariants":true},{"id":774,"country":"CL","sex":"M","name":"Pedro Villagrán Lagos","first":"Pedro","surname":"Villagrán","age":72,"birthDate":"07/04/1954","noVariants":true},{"id":775,"country":"CL","sex":"F","name":"Josefina Cabezas Mora","first":"Josefina","surname":"Cabezas","age":50,"birthDate":"14/09/1976","noVariants":true},{"id":776,"country":"CL","sex":"M","name":"Ignacio Cárdenas Figueroa","first":"Ignacio","surname":"Cárdenas","age":45,"birthDate":"21/05/1981","noVariants":true},{"id":777,"country":"CL","sex":"F","name":"Beatriz Curihuentro Soto","first":"Beatriz","surname":"Curihuentro","age":25,"birthDate":"01/01/2001","noVariants":true},{"id":778,"country":"CL","sex":"M","name":"Víctor Manquilef Cares","first":"Víctor","surname":"Manquilef","age":42,"birthDate":"08/06/1984","noVariants":true},{"id":779,"country":"CL","sex":"F","name":"Raquel Palacios Díaz","first":"Raquel","surname":"Palacios","age":45,"birthDate":"15/02/1981","noVariants":true},{"id":780,"country":"CL","sex":"M","name":"Moisés Salinas Cornejo","first":"Moisés","surname":"Salinas","age":50,"birthDate":"22/07/1976","noVariants":true},{"id":781,"country":"CL","sex":"F","name":"Dalia Arancibia Bustamante","first":"Dalia","surname":"Arancibia","age":55,"birthDate":"02/03/1971","noVariants":true},{"id":782,"country":"CL","sex":"M","name":"Sergio Zambrano Orellana","first":"Sergio","surname":"Zambrano","age":40,"birthDate":"09/08/1986","noVariants":true},{"id":783,"country":"CL","sex":"F","name":"Verónica Garrido Salgado","first":"Verónica","surname":"Garrido","age":33,"birthDate":"16/04/1993","noVariants":true},{"id":784,"country":"CL","sex":"M","name":"Arturo Alvear Montecinos","first":"Arturo","surname":"Alvear","age":30,"birthDate":"23/09/1996","noVariants":true},{"id":785,"country":"CL","sex":"F","name":"Natalia Millapán Gutiérrez","first":"Natalia","surname":"Millapán","age":58,"birthDate":"03/05/1968","noVariants":true},{"id":786,"country":"CL","sex":"M","name":"Ciro Carrasco Ibáñez","first":"Ciro","surname":"Carrasco","age":66,"birthDate":"10/01/1960","noVariants":true},{"id":787,"country":"CL","sex":"F","name":"Consuelo Echeverría Cruz","first":"Consuelo","surname":"Echeverría","age":42,"birthDate":"17/06/1984","noVariants":true},{"id":788,"country":"CL","sex":"M","name":"Leonardo Jara Escalona","first":"Leonardo","surname":"Jara","age":45,"birthDate":"24/02/1981","noVariants":true},{"id":789,"country":"CL","sex":"F","name":"Jacinta Loyola Henríquez","first":"Jacinta","surname":"Loyola","age":28,"birthDate":"04/07/1998","noVariants":true},{"id":790,"country":"CL","sex":"M","name":"Leandro Painefil Guzmán","first":"Leandro","surname":"Painefil","age":55,"birthDate":"11/03/1971","noVariants":true},{"id":791,"country":"CL","sex":"F","name":"Adriana Llancamán Vega","first":"Adriana","surname":"Llancamán","age":65,"birthDate":"18/08/1961","noVariants":true},{"id":792,"country":"CL","sex":"M","name":"Félix Rojas Maureira","first":"Félix","surname":"Rojas","age":62,"birthDate":"25/04/1964","noVariants":true},{"id":793,"country":"CL","sex":"F","name":"Cecilia Canales Fuenzalida","first":"Cecilia","surname":"Canales","age":55,"birthDate":"05/09/1971","noVariants":true},{"id":794,"country":"CL","sex":"M","name":"Esteban Becerra Núñez","first":"Esteban","surname":"Becerra","age":42,"birthDate":"12/05/1984","noVariants":true},{"id":795,"country":"CL","sex":"F","name":"Laura Valenzuela Acuña","first":"Laura","surname":"Valenzuela","age":24,"birthDate":"19/01/2002","noVariants":true},{"id":796,"country":"CL","sex":"M","name":"Renato Ulloa Sandoval","first":"Renato","surname":"Ulloa","age":38,"birthDate":"26/06/1988","noVariants":true},{"id":797,"country":"CL","sex":"F","name":"Marisol Hidalgo Campos","first":"Marisol","surname":"Hidalgo","age":60,"birthDate":"06/02/1966","noVariants":true},{"id":798,"country":"CL","sex":"M","name":"Camilo Parra Vásquez","first":"Camilo","surname":"Parra","age":60,"birthDate":"13/07/1966","noVariants":true},{"id":799,"country":"CL","sex":"F","name":"Inés Cisternas Leiva","first":"Inés","surname":"Cisternas","age":50,"birthDate":"20/03/1976","noVariants":true},{"id":800,"country":"CL","sex":"M","name":"Benicio Mardones Tapia","first":"Benicio","surname":"Mardones","age":20,"birthDate":"27/08/2006","noVariants":true},{"id":801,"country":"CL","sex":"F","name":"Mariana Alarcón Pozo","first":"Mariana","surname":"Alarcón","age":45,"birthDate":"07/04/1981","noVariants":true},{"id":802,"country":"CL","sex":"F","name":"Celeste Orellana Jara","first":"Celeste","surname":"Orellana","age":55,"birthDate":"14/09/1971","noVariants":true},{"id":803,"country":"CL","sex":"M","name":"Mauricio Hueche Cuevas","first":"Mauricio","surname":"Hueche","age":40,"birthDate":"21/05/1986","noVariants":true},{"id":804,"country":"CL","sex":"F","name":"Rocío Yáñez Miranda","first":"Rocío","surname":"Yáñez","age":45,"birthDate":"01/01/1981","noVariants":true},{"id":805,"country":"CL","sex":"M","name":"Pablo San Martín Rebolledo","first":"Pablo","surname":"San Martín","age":38,"birthDate":"08/06/1988","noVariants":true},{"id":806,"country":"CL","sex":"F","name":"Alicia Lienlaf Nahuelpán","first":"Alicia","surname":"Lienlaf","age":30,"birthDate":"15/02/1996","noVariants":true},{"id":807,"country":"CL","sex":"F","name":"Noelia Aguilera Araya","first":"Noelia","surname":"Aguilera","age":38,"birthDate":"01/01/1988","noVariants":true},{"id":808,"country":"DE","sex":"M","name":"Leonel Benavides Muñoz","first":"Leonel","surname":"Benavides","age":38,"birthDate":"08/06/1988","noVariants":true},{"id":809,"country":"IT","sex":"F","name":"Graciela Figueroa Ruiz","first":"Graciela","surname":"Figueroa","age":55,"birthDate":"15/02/1971","noVariants":true},{"id":810,"country":"PE","sex":"M","name":"Humberto Maldonado Opazo","first":"Humberto","surname":"Maldonado","age":72,"birthDate":"22/07/1954","noVariants":true},{"id":811,"country":"VE","sex":"F","name":"Elsa Quintana Vidal","first":"Elsa","surname":"Quintana","age":29,"birthDate":"02/03/1997","noVariants":true},{"id":812,"country":"CN","sex":"M","name":"Wang Jun","first":"Jun","surname":"Wang","age":46,"birthDate":"09/08/1980","noVariants":true},{"id":813,"country":"DE","sex":"F","name":"Viviana Caniupan Henríquez","first":"Viviana","surname":"Caniupan","age":63,"birthDate":"16/04/1963","noVariants":true},{"id":814,"country":"IT","sex":"M","name":"Tomás Cayún Molina","first":"Tomás","surname":"Cayún","age":80,"birthDate":"23/09/1946","noVariants":true},{"id":815,"country":"PE","sex":"F","name":"Leonor Beltrán Valenzuela","first":"Leonor","surname":"Beltrán","age":37,"birthDate":"03/05/1989","noVariants":true},{"id":816,"country":"VE","sex":"M","name":"Dimas Farías Torres","first":"Dimas","surname":"Farías","age":54,"birthDate":"10/01/1972","noVariants":true},{"id":817,"country":"CN","sex":"F","name":"Xu Fang","first":"Fang","surname":"Xu","age":71,"birthDate":"17/06/1955","noVariants":true},{"id":818,"country":"DE","sex":"M","name":"Abel Pizarro Ahumada","first":"Abel","surname":"Pizarro","age":28,"birthDate":"24/02/1998","noVariants":true},{"id":819,"country":"IT","sex":"F","name":"Gloria Toledo Fierro","first":"Gloria","surname":"Toledo","age":45,"birthDate":"04/07/1981","noVariants":true},{"id":820,"country":"PE","sex":"M","name":"Fabián Zelada Nahuelquín","first":"Fabián","surname":"Zelada","age":62,"birthDate":"11/03/1964","noVariants":true},{"id":821,"country":"VE","sex":"F","name":"Irma Rainao Sepúlveda","first":"Irma","surname":"Rainao","age":79,"birthDate":"18/08/1947","noVariants":true},{"id":822,"country":"CN","sex":"M","name":"Zhou Hao","first":"Hao","surname":"Zhou","age":36,"birthDate":"25/04/1990","noVariants":true},{"id":823,"country":"CL","sex":"F","name":"Celina Durán Mella","first":"Celina","surname":"Durán","age":53,"birthDate":"05/09/1973","noVariants":true},{"id":824,"country":"CL","sex":"M","name":"Ramiro Iturra Escobar","first":"Ramiro","surname":"Iturra","age":70,"birthDate":"12/05/1956","noVariants":true},{"id":825,"country":"CL","sex":"F","name":"Pamela Pérez Mansilla","first":"Pamela","surname":"Pérez","age":27,"birthDate":"19/01/1999","noVariants":true},{"id":826,"country":"CL","sex":"M","name":"Gonzalo Suárez Maturana","first":"Gonzalo","surname":"Suárez","age":44,"birthDate":"26/06/1982","noVariants":true},{"id":827,"country":"CL","sex":"F","name":"Eugenia Zamora Ibáñez","first":"Eugenia","surname":"Zamora","age":61,"birthDate":"06/02/1965","noVariants":true},{"id":828,"country":"CL","sex":"M","name":"Lautaro Quintriqueo Gallardo","first":"Lautaro","surname":"Quintriqueo","age":78,"birthDate":"13/07/1948","noVariants":true},{"id":829,"country":"CL","sex":"F","name":"Sandra Baeza Lara","first":"Sandra","surname":"Baeza","age":35,"birthDate":"20/03/1991","noVariants":true},{"id":830,"country":"CL","sex":"M","name":"Baltazar Cuevas Aguirre","first":"Baltazar","surname":"Cuevas","age":52,"birthDate":"27/08/1974","noVariants":true},{"id":831,"country":"CL","sex":"F","name":"Manuela Henríquez Soza","first":"Manuela","surname":"Henríquez","age":69,"birthDate":"07/04/1957","noVariants":true},{"id":832,"country":"CL","sex":"M","name":"Hugo Ortega Tello","first":"Hugo","surname":"Ortega","age":26,"birthDate":"14/09/2000","noVariants":true},{"id":833,"country":"CL","sex":"F","name":"Mirta Soto Jorquera","first":"Mirta","surname":"Soto","age":43,"birthDate":"21/05/1983","noVariants":true},{"id":834,"country":"CL","sex":"M","name":"Lautaro Villalobos Painemal","first":"Lautaro","surname":"Villalobos","age":60,"birthDate":"01/01/1966","noVariants":true},{"id":835,"country":"CL","sex":"F","name":"Griselda Panichini Tapia","first":"Griselda","surname":"Panichini","age":77,"birthDate":"08/06/1949","noVariants":true},{"id":836,"country":"CL","sex":"M","name":"Francisco Albornoz Salinas","first":"Francisco","surname":"Albornoz","age":34,"birthDate":"15/02/1992","noVariants":true},{"id":837,"country":"CL","sex":"F","name":"Elisa Chacón Cornejo","first":"Elisa","surname":"Chacón","age":51,"birthDate":"22/07/1975","noVariants":true},{"id":838,"country":"CL","sex":"M","name":"Axel Guerra Riquelme","first":"Axel","surname":"Guerra","age":68,"birthDate":"02/03/1958","noVariants":true},{"id":839,"country":"CL","sex":"F","name":"Cristina Núñez Alvarado","first":"Cristina","surname":"Núñez","age":25,"birthDate":"09/08/2001","noVariants":true},{"id":840,"country":"CL","sex":"M","name":"Rubén Saavedra Poblete","first":"Rubén","surname":"Saavedra","age":42,"birthDate":"16/04/1984","noVariants":true},{"id":841,"country":"CL","sex":"F","name":"Valeria Velásquez Concha","first":"Valeria","surname":"Velásquez","age":59,"birthDate":"23/09/1967","noVariants":true},{"id":842,"country":"CL","sex":"M","name":"Boris Neculman Carmona","first":"Boris","surname":"Neculman","age":76,"birthDate":"03/05/1950","noVariants":true},{"id":843,"country":"CL","sex":"F","name":"Dora Acuña Meza","first":"Dora","surname":"Acuña","age":33,"birthDate":"10/01/1993","noVariants":true},{"id":844,"country":"CL","sex":"M","name":"Samuel Cerda Rebolledo","first":"Samuel","surname":"Cerda","age":50,"birthDate":"17/06/1976","noVariants":true},{"id":845,"country":"CL","sex":"F","name":"Gabriela González Urrutia","first":"Gabriela","surname":"González","age":67,"birthDate":"24/02/1959","noVariants":true},{"id":846,"country":"CL","sex":"M","name":"Ricardo Muñoz Navarrete","first":"Ricardo","surname":"Muñoz","age":24,"birthDate":"04/07/2002","noVariants":true},{"id":847,"country":"CL","sex":"F","name":"Esperanza Romo Merino","first":"Esperanza","surname":"Romo","age":41,"birthDate":"11/03/1985","noVariants":true},{"id":848,"country":"CL","sex":"M","name":"Tobías Vásquez Alarcón","first":"Tobías","surname":"Vásquez","age":58,"birthDate":"18/08/1968","noVariants":true},{"id":849,"country":"CL","sex":"F","name":"Noemí Marileo Vergara","first":"Noemí","surname":"Marileo","age":75,"birthDate":"25/04/1951","noVariants":true},{"id":850,"country":"CL","sex":"M","name":"Manuel Acevedo Orrego","first":"Manuel","surname":"Acevedo","age":32,"birthDate":"05/09/1994","noVariants":true},{"id":851,"country":"CL","sex":"F","name":"Victoria Caro Naranjo","first":"Victoria","surname":"Caro","age":49,"birthDate":"12/05/1977","noVariants":true},{"id":852,"country":"CL","sex":"M","name":"Joel Gatica Carvajal","first":"Joel","surname":"Gatica","age":66,"birthDate":"19/01/1960","noVariants":true},{"id":853,"country":"CL","sex":"F","name":"Alejandra Márquez Pavez","first":"Alejandra","surname":"Márquez","age":23,"birthDate":"26/06/2003","noVariants":true},{"id":854,"country":"CL","sex":"M","name":"César Riveros Cárcamo","first":"César","surname":"Riveros","age":40,"birthDate":"06/02/1986","noVariants":true},{"id":855,"country":"CL","sex":"F","name":"Yolanda Uribe Burgos","first":"Yolanda","surname":"Uribe","age":57,"birthDate":"13/07/1969","noVariants":true},{"id":856,"country":"CL","sex":"M","name":"Emiliano Huaiquimil Oyarzo","first":"Emiliano","surname":"Huaiquimil","age":74,"birthDate":"20/03/1952","noVariants":true},{"id":857,"country":"CL","sex":"F","name":"Noelia Acevedo Pinto","first":"Noelia","surname":"Acevedo","age":31,"birthDate":"27/08/1995","noVariants":true},{"id":858,"country":"CL","sex":"M","name":"Leonel Caro Barrientos","first":"Leonel","surname":"Caro","age":48,"birthDate":"07/04/1978","noVariants":true},{"id":859,"country":"CL","sex":"F","name":"Graciela Gatica Cofré","first":"Graciela","surname":"Gatica","age":65,"birthDate":"14/09/1961","noVariants":true},{"id":860,"country":"CL","sex":"M","name":"Humberto Márquez Paredes","first":"Humberto","surname":"Márquez","age":22,"birthDate":"21/05/2004","noVariants":true},{"id":861,"country":"CL","sex":"F","name":"Elsa Riveros Villar","first":"Elsa","surname":"Riveros","age":39,"birthDate":"01/01/1987","noVariants":true},{"id":862,"country":"CL","sex":"M","name":"Gerardo Uribe Rojas","first":"Gerardo","surname":"Uribe","age":56,"birthDate":"08/06/1970","noVariants":true},{"id":863,"country":"CL","sex":"F","name":"Viviana Huaiquimil Bustos","first":"Viviana","surname":"Huaiquimil","age":73,"birthDate":"15/02/1953","noVariants":true},{"id":864,"country":"CL","sex":"M","name":"Tomás Aguilera Bravo","first":"Tomás","surname":"Aguilera","age":30,"birthDate":"22/07/1996","noVariants":true},{"id":865,"country":"CL","sex":"F","name":"Leonor Benavides Yáñez","first":"Leonor","surname":"Benavides","age":47,"birthDate":"02/03/1979","noVariants":true},{"id":866,"country":"CL","sex":"M","name":"Dimas Figueroa Valdivia","first":"Dimas","surname":"Figueroa","age":64,"birthDate":"09/08/1962","noVariants":true},{"id":867,"country":"CL","sex":"F","name":"Melisa Maldonado Medina","first":"Melisa","surname":"Maldonado","age":21,"birthDate":"16/04/2005","noVariants":true},{"id":868,"country":"CL","sex":"M","name":"Abel Quintana Campos","first":"Abel","surname":"Quintana","age":38,"birthDate":"23/09/1988","noVariants":true},{"id":869,"country":"CL","sex":"F","name":"Gloria Trujillo Hormazábal","first":"Gloria","surname":"Trujillo","age":55,"birthDate":"03/05/1971","noVariants":true},{"id":870,"country":"CL","sex":"M","name":"Fabián Caniupan Silva","first":"Fabián","surname":"Caniupan","age":72,"birthDate":"10/01/1954","noVariants":true},{"id":871,"country":"CL","sex":"F","name":"Irma Cayún Rivas","first":"Irma","surname":"Cayún","age":29,"birthDate":"17/06/1997","noVariants":true},{"id":872,"country":"CL","sex":"M","name":"Maximiliano Beltrán Cares","first":"Maximiliano","surname":"Beltrán","age":46,"birthDate":"24/02/1980","noVariants":true},{"id":873,"country":"CL","sex":"F","name":"Celina Farías Veloso","first":"Celina","surname":"Farías","age":63,"birthDate":"04/07/1963","noVariants":true},{"id":874,"country":"CL","sex":"M","name":"Ramiro Lobos Arce","first":"Ramiro","surname":"Lobos","age":80,"birthDate":"11/03/1946","noVariants":true},{"id":875,"country":"CL","sex":"F","name":"Pamela Pizarro Albarrán","first":"Pamela","surname":"Pizarro","age":37,"birthDate":"18/08/1989","noVariants":true},{"id":876,"country":"CL","sex":"M","name":"Gonzalo Toledo Fuentes","first":"Gonzalo","surname":"Toledo","age":54,"birthDate":"25/04/1972","noVariants":true},{"id":877,"country":"CL","sex":"F","name":"Eugenia Zelada Pino","first":"Eugenia","surname":"Zelada","age":71,"birthDate":"05/09/1955","noVariants":true},{"id":878,"country":"CL","sex":"M","name":"Lautaro Rainao Lagos","first":"Lautaro","surname":"Rainao","age":28,"birthDate":"12/05/1998","noVariants":true},{"id":879,"country":"CL","sex":"F","name":"Sandra Barrera Aravena","first":"Sandra","surname":"Barrera","age":45,"birthDate":"19/01/1981","noVariants":true},{"id":880,"country":"CL","sex":"M","name":"Baltazar Durán Olivares","first":"Baltazar","surname":"Durán","age":62,"birthDate":"26/06/1964","noVariants":true},{"id":881,"country":"CL","sex":"F","name":"Manuela Iturra Garrido","first":"Manuela","surname":"Iturra","age":79,"birthDate":"06/02/1947","noVariants":true},{"id":882,"country":"CL","sex":"M","name":"Hugo Pérez Zúñiga","first":"Hugo","surname":"Pérez","age":36,"birthDate":"13/07/1990","noVariants":true},{"id":883,"country":"CL","sex":"F","name":"Mirta Suárez Lizama","first":"Mirta","surname":"Suárez","age":53,"birthDate":"20/03/1973","noVariants":true},{"id":884,"country":"CL","sex":"M","name":"Lautaro Zamora Soto","first":"Lautaro","surname":"Zamora","age":70,"birthDate":"27/08/1956","noVariants":true},{"id":885,"country":"CL","sex":"F","name":"Griselda Quintriqueo Moya","first":"Griselda","surname":"Quintriqueo","age":27,"birthDate":"07/04/1999","noVariants":true},{"id":886,"country":"CL","sex":"M","name":"Francisco Baeza Millar","first":"Francisco","surname":"Baeza","age":44,"birthDate":"14/09/1982","noVariants":true},{"id":887,"country":"CL","sex":"F","name":"Elisa Cuevas Quiroz","first":"Elisa","surname":"Cuevas","age":61,"birthDate":"21/05/1965","noVariants":true},{"id":888,"country":"CL","sex":"M","name":"Axel Henríquez Muga","first":"Axel","surname":"Henríquez","age":78,"birthDate":"01/01/1948","noVariants":true},{"id":889,"country":"CL","sex":"F","name":"Cristina Ortega Cordero","first":"Cristina","surname":"Ortega","age":35,"birthDate":"08/06/1991","noVariants":true},{"id":890,"country":"CL","sex":"M","name":"Rubén Soto Contreras","first":"Rubén","surname":"Soto","age":52,"birthDate":"15/02/1974","noVariants":true},{"id":891,"country":"CL","sex":"F","name":"Valeria Villalobos Carrasco","first":"Valeria","surname":"Villalobos","age":69,"birthDate":"22/07/1957","noVariants":true},{"id":892,"country":"CL","sex":"M","name":"Boris Panichini Reyes","first":"Boris","surname":"Panichini","age":26,"birthDate":"02/03/2000","noVariants":true},{"id":893,"country":"CL","sex":"F","name":"Dora Albornoz Leiva","first":"Dora","surname":"Albornoz","age":43,"birthDate":"09/08/1983","noVariants":true},{"id":894,"country":"CL","sex":"M","name":"Samuel Chacón Cisternas","first":"Samuel","surname":"Chacón","age":60,"birthDate":"16/04/1966","noVariants":true},{"id":895,"country":"CL","sex":"F","name":"Gabriela Guerra Sandoval","first":"Gabriela","surname":"Guerra","age":77,"birthDate":"23/09/1949","noVariants":true},{"id":896,"country":"CL","sex":"M","name":"Ricardo Núñez Barra","first":"Ricardo","surname":"Núñez","age":34,"birthDate":"03/05/1992","noVariants":true},{"id":897,"country":"CL","sex":"F","name":"Esperanza Saavedra Peña","first":"Esperanza","surname":"Saavedra","age":51,"birthDate":"10/01/1975","noVariants":true},{"id":898,"country":"CL","sex":"M","name":"Tobías Velásquez Cabrera","first":"Tobías","surname":"Velásquez","age":68,"birthDate":"17/06/1958","noVariants":true},{"id":899,"country":"CL","sex":"F","name":"Noemí Neculman Sanhueza","first":"Noemí","surname":"Neculman","age":25,"birthDate":"24/02/2001","noVariants":true},{"id":900,"country":"CL","sex":"M","name":"Manuel Acuña Godoy","first":"Manuel","surname":"Acuña","age":42,"birthDate":"04/07/1984","noVariants":true},{"id":901,"country":"CL","sex":"F","name":"Victoria Cerda Elgueta","first":"Victoria","surname":"Cerda","age":59,"birthDate":"11/03/1967","noVariants":true},{"id":902,"country":"CL","sex":"M","name":"Joel González Villegas","first":"Joel","surname":"González","age":76,"birthDate":"18/08/1950","noVariants":true},{"id":903,"country":"CL","sex":"F","name":"Alejandra Muñoz Leal","first":"Alejandra","surname":"Muñoz","age":33,"birthDate":"25/04/1993","noVariants":true},{"id":904,"country":"CL","sex":"M","name":"César Romo Araya","first":"César","surname":"Romo","age":50,"birthDate":"05/09/1976","noVariants":true},{"id":905,"country":"CL","sex":"F","name":"Yolanda Vásquez Muñoz","first":"Yolanda","surname":"Vásquez","age":67,"birthDate":"12/05/1959","noVariants":true},{"id":906,"country":"CL","sex":"M","name":"Emiliano Marileo Ruiz","first":"Emiliano","surname":"Marileo","age":24,"birthDate":"19/01/2002","noVariants":true},{"id":907,"country":"VE","sex":"F","name":"Elsa Quintana Vidal","first":"Elsa","surname":"Quintana","age":29,"birthDate":"02/03/1997","noVariants":true,"lookalikeOf":811},{"id":908,"country":"VE","sex":"M","name":"Dimas Farías Torres","first":"Dimas","surname":"Farías","age":54,"birthDate":"10/01/1972","noVariants":true,"lookalikeOf":816},{"id":909,"country":"VE","sex":"F","name":"Irma Rainao Sepúlveda","first":"Irma","surname":"Rainao","age":79,"birthDate":"18/08/1947","noVariants":true,"lookalikeOf":821},{"id":910,"country":"CL","sex":"M","name":"Gonzalo Suárez Maturana","first":"Gonzalo","surname":"Suárez","age":44,"birthDate":"26/06/1982","noVariants":true,"lookalikeOf":826},{"id":911,"country":"CL","sex":"F","name":"Manuela Henríquez Soza","first":"Manuela","surname":"Henríquez","age":69,"birthDate":"07/04/1957","noVariants":true,"lookalikeOf":831},{"id":912,"country":"CL","sex":"M","name":"Francisco Albornoz Salinas","first":"Francisco","surname":"Albornoz","age":34,"birthDate":"15/02/1992","noVariants":true,"lookalikeOf":836},{"id":913,"country":"CL","sex":"F","name":"Valeria Velásquez Concha","first":"Valeria","surname":"Velásquez","age":59,"birthDate":"23/09/1967","noVariants":true,"lookalikeOf":841},{"id":914,"country":"CL","sex":"M","name":"Ricardo Muñoz Navarrete","first":"Ricardo","surname":"Muñoz","age":24,"birthDate":"04/07/2002","noVariants":true,"lookalikeOf":846},{"id":915,"country":"CL","sex":"F","name":"Victoria Caro Naranjo","first":"Victoria","surname":"Caro","age":49,"birthDate":"12/05/1977","noVariants":true,"lookalikeOf":851},{"id":916,"country":"CL","sex":"M","name":"Emiliano Huaiquimil Oyarzo","first":"Emiliano","surname":"Huaiquimil","age":74,"birthDate":"20/03/1952","noVariants":true,"lookalikeOf":856},{"id":917,"country":"CL","sex":"F","name":"Elsa Riveros Villar","first":"Elsa","surname":"Riveros","age":39,"birthDate":"01/01/1987","noVariants":true,"lookalikeOf":861},{"id":918,"country":"CL","sex":"M","name":"Dimas Figueroa Valdivia","first":"Dimas","surname":"Figueroa","age":64,"birthDate":"09/08/1962","noVariants":true,"lookalikeOf":866},{"id":919,"country":"CL","sex":"F","name":"Irma Cayún Rivas","first":"Irma","surname":"Cayún","age":29,"birthDate":"17/06/1997","noVariants":true,"lookalikeOf":871},{"id":920,"country":"CL","sex":"M","name":"Gonzalo Toledo Fuentes","first":"Gonzalo","surname":"Toledo","age":54,"birthDate":"25/04/1972","noVariants":true,"lookalikeOf":876},{"id":921,"country":"CL","sex":"F","name":"Manuela Iturra Garrido","first":"Manuela","surname":"Iturra","age":79,"birthDate":"06/02/1947","noVariants":true,"lookalikeOf":881},{"id":922,"country":"CL","sex":"M","name":"Francisco Baeza Millar","first":"Francisco","surname":"Baeza","age":44,"birthDate":"14/09/1982","noVariants":true,"lookalikeOf":886},{"id":923,"country":"CL","sex":"F","name":"Valeria Villalobos Carrasco","first":"Valeria","surname":"Villalobos","age":69,"birthDate":"22/07/1957","noVariants":true,"lookalikeOf":891},{"id":924,"country":"CL","sex":"M","name":"Ricardo Núñez Barra","first":"Ricardo","surname":"Núñez","age":34,"birthDate":"03/05/1992","noVariants":true,"lookalikeOf":896},{"id":925,"country":"CL","sex":"F","name":"Victoria Cerda Elgueta","first":"Victoria","surname":"Cerda","age":59,"birthDate":"11/03/1967","noVariants":true,"lookalikeOf":901},{"id":926,"country":"CL","sex":"M","name":"Emiliano Marileo Ruiz","first":"Emiliano","surname":"Marileo","age":24,"birthDate":"19/01/2002","noVariants":true,"lookalikeOf":906},{"id":927,"country":"CN","sex":"F","name":"Huang Jing","first":"Jing","surname":"Huang","age":46,"birthDate":"01/01/1980","noVariants":true},{"id":928,"country":"DE","sex":"M","name":"Roberto Astudillo Muñoz","first":"Roberto","surname":"Astudillo","age":69,"birthDate":"08/06/1957","noVariants":true},{"id":929,"country":"IT","sex":"F","name":"Marcela González Ruiz","first":"Marcela","surname":"González","age":30,"birthDate":"15/02/1996","noVariants":true},{"id":930,"country":"PE","sex":"M","name":"Marcelo González Opazo","first":"Marcelo","surname":"González","age":53,"birthDate":"22/07/1973","noVariants":true},{"id":931,"country":"VE","sex":"F","name":"Sara Marin Vidal","first":"Sara","surname":"Marin","age":76,"birthDate":"02/03/1950","noVariants":true},{"id":932,"country":"CN","sex":"M","name":"Wu Tao","first":"Tao","surname":"Wu","age":37,"birthDate":"09/08/1989","noVariants":true},{"id":933,"country":"DE","sex":"F","name":"Nancy Pinilla Henríquez","first":"Nancy","surname":"Pinilla","age":60,"birthDate":"16/04/1966","noVariants":true},{"id":934,"country":"IT","sex":"M","name":"Felipe Pinilla Molina","first":"Felipe","surname":"Pinilla","age":21,"birthDate":"23/09/2005","noVariants":true},{"id":935,"country":"PE","sex":"F","name":"Ruth Campos Valenzuela","first":"Ruth","surname":"Campos","age":44,"birthDate":"03/05/1982","noVariants":true},{"id":936,"country":"VE","sex":"M","name":"Daniel Campos Torres","first":"Daniel","surname":"Campos","age":67,"birthDate":"10/01/1959","noVariants":true},{"id":937,"country":"CN","sex":"F","name":"Lin Xia","first":"Xia","surname":"Lin","age":28,"birthDate":"17/06/1998","noVariants":true},{"id":938,"country":"DE","sex":"M","name":"Diego Hormazábal Ahumada","first":"Diego","surname":"Hormazábal","age":51,"birthDate":"24/02/1975","noVariants":true},{"id":939,"country":"IT","sex":"F","name":"Florencia Molina Fierro","first":"Florencia","surname":"Molina","age":74,"birthDate":"04/07/1952","noVariants":true},{"id":940,"country":"PE","sex":"M","name":"Walter Molina Nahuelquín","first":"Walter","surname":"Molina","age":35,"birthDate":"11/03/1991","noVariants":true},{"id":941,"country":"VE","sex":"F","name":"Lissette Sanhueza Sepúlveda","first":"Lissette","surname":"Sanhueza","age":58,"birthDate":"18/08/1968","noVariants":true},{"id":942,"country":"CL","sex":"M","name":"Emilio Sanhueza Parra","first":"Emilio","surname":"Sanhueza","age":81,"birthDate":"25/04/1945","noVariants":true},{"id":943,"country":"CL","sex":"F","name":"Mariela Duarte Mella","first":"Mariela","surname":"Duarte","age":42,"birthDate":"05/09/1984","noVariants":true},{"id":944,"country":"CL","sex":"M","name":"Iván Duarte Escobar","first":"Iván","surname":"Duarte","age":65,"birthDate":"12/05/1961","noVariants":true},{"id":945,"country":"CL","sex":"F","name":"Solange Lizama Mansilla","first":"Solange","surname":"Lizama","age":26,"birthDate":"19/01/2000","noVariants":true},{"id":946,"country":"CL","sex":"M","name":"Vicente Lizama Maturana","first":"Vicente","surname":"Lizama","age":49,"birthDate":"26/06/1977","noVariants":true},{"id":947,"country":"CL","sex":"F","name":"Ingrid Olivares Ibáñez","first":"Ingrid","surname":"Olivares","age":72,"birthDate":"06/02/1954","noVariants":true},{"id":948,"country":"CL","sex":"M","name":"Rolando Olivares Gallardo","first":"Rolando","surname":"Olivares","age":33,"birthDate":"13/07/1993","noVariants":true},{"id":949,"country":"CL","sex":"F","name":"Carolina Ávalos Lara","first":"Carolina","surname":"Ávalos","age":56,"birthDate":"20/03/1970","noVariants":true},{"id":950,"country":"CL","sex":"M","name":"Omar Ávalos Aguirre","first":"Omar","surname":"Ávalos","age":79,"birthDate":"27/08/1947","noVariants":true},{"id":951,"country":"CL","sex":"F","name":"Esther Gormaz Soza","first":"Esther","surname":"Gormaz","age":40,"birthDate":"07/04/1986","noVariants":true},{"id":952,"country":"CL","sex":"M","name":"Alex Gormaz Tello","first":"Alex","surname":"Gormaz","age":63,"birthDate":"14/09/1963","noVariants":true},{"id":953,"country":"CL","sex":"F","name":"Gladys Meza Jorquera","first":"Gladys","surname":"Meza","age":24,"birthDate":"21/05/2002","noVariants":true},{"id":954,"country":"CL","sex":"M","name":"Antonio Meza Painemal","first":"Antonio","surname":"Meza","age":47,"birthDate":"01/01/1979","noVariants":true},{"id":955,"country":"CL","sex":"F","name":"Norma Robles Tapia","first":"Norma","surname":"Robles","age":70,"birthDate":"08/06/1956","noVariants":true},{"id":956,"country":"CL","sex":"M","name":"Benjamín Robles Salinas","first":"Benjamín","surname":"Robles","age":31,"birthDate":"15/02/1995","noVariants":true},{"id":957,"country":"CL","sex":"F","name":"Aida Cid Cornejo","first":"Aida","surname":"Cid","age":54,"birthDate":"22/07/1972","noVariants":true},{"id":958,"country":"CL","sex":"M","name":"David Cid Riquelme","first":"David","surname":"Cid","age":77,"birthDate":"02/03/1949","noVariants":true},{"id":959,"country":"CL","sex":"F","name":"Carmen Illanes Alvarado","first":"Carmen","surname":"Illanes","age":38,"birthDate":"09/08/1988","noVariants":true},{"id":960,"country":"CL","sex":"M","name":"Héctor Illanes Poblete","first":"Héctor","surname":"Illanes","age":61,"birthDate":"16/04/1965","noVariants":true},{"id":961,"country":"CL","sex":"F","name":"Pilar Montecinos Concha","first":"Pilar","surname":"Montecinos","age":22,"birthDate":"23/09/2004","noVariants":true},{"id":962,"country":"CL","sex":"M","name":"Guillermo Montecinos Carmona","first":"Guillermo","surname":"Montecinos","age":45,"birthDate":"03/05/1981","noVariants":true},{"id":963,"country":"CL","sex":"F","name":"Sonia Vallejos Meza","first":"Sonia","surname":"Vallejos","age":68,"birthDate":"10/01/1958","noVariants":true},{"id":964,"country":"CL","sex":"M","name":"Cristián Vallejos Rebolledo","first":"Cristián","surname":"Vallejos","age":29,"birthDate":"17/06/1997","noVariants":true},{"id":965,"country":"CL","sex":"F","name":"Susana Farfán Urrutia","first":"Susana","surname":"Farfán","age":52,"birthDate":"24/02/1974","noVariants":true},{"id":966,"country":"CL","sex":"M","name":"Rafael Farfán Navarrete","first":"Rafael","surname":"Farfán","age":75,"birthDate":"04/07/1951","noVariants":true},{"id":967,"country":"CL","sex":"F","name":"Patricia Mancilla Merino","first":"Patricia","surname":"Mancilla","age":36,"birthDate":"11/03/1990","noVariants":true},{"id":968,"country":"CL","sex":"M","name":"Roberto Mancilla Alarcón","first":"Roberto","surname":"Mancilla","age":59,"birthDate":"18/08/1967","noVariants":true},{"id":969,"country":"CL","sex":"F","name":"Marcela Ovalle Vergara","first":"Marcela","surname":"Ovalle","age":20,"birthDate":"25/04/2006","noVariants":true},{"id":970,"country":"CL","sex":"M","name":"Marcelo Ovalle Orrego","first":"Marcelo","surname":"Ovalle","age":43,"birthDate":"05/09/1983","noVariants":true},{"id":971,"country":"CL","sex":"F","name":"Sara Cáceres Naranjo","first":"Sara","surname":"Cáceres","age":66,"birthDate":"12/05/1960","noVariants":true},{"id":972,"country":"CL","sex":"M","name":"Enrique Cáceres Carvajal","first":"Enrique","surname":"Cáceres","age":27,"birthDate":"19/01/1999","noVariants":true},{"id":973,"country":"CL","sex":"F","name":"Nancy Hermosilla Pavez","first":"Nancy","surname":"Hermosilla","age":50,"birthDate":"26/06/1976","noVariants":true},{"id":974,"country":"CL","sex":"M","name":"Felipe Hermosilla Cárcamo","first":"Felipe","surname":"Hermosilla","age":73,"birthDate":"06/02/1953","noVariants":true},{"id":975,"country":"CL","sex":"F","name":"Ruth Miranda Burgos","first":"Ruth","surname":"Miranda","age":34,"birthDate":"13/07/1992","noVariants":true},{"id":976,"country":"CL","sex":"M","name":"Daniel Miranda Oyarzo","first":"Daniel","surname":"Miranda","age":57,"birthDate":"20/03/1969","noVariants":true},{"id":977,"country":"CL","sex":"F","name":"Francisca Salgado Pinto","first":"Francisca","surname":"Salgado","age":80,"birthDate":"27/08/1946","noVariants":true},{"id":978,"country":"CL","sex":"M","name":"Diego Salgado Barrientos","first":"Diego","surname":"Salgado","age":41,"birthDate":"07/04/1985","noVariants":true},{"id":979,"country":"CL","sex":"F","name":"Florencia Cuadra Cofré","first":"Florencia","surname":"Cuadra","age":64,"birthDate":"14/09/1962","noVariants":true},{"id":980,"country":"CL","sex":"M","name":"Walter Cuadra Paredes","first":"Walter","surname":"Cuadra","age":25,"birthDate":"21/05/2001","noVariants":true},{"id":981,"country":"CL","sex":"F","name":"Lissette León Villar","first":"Lissette","surname":"León","age":48,"birthDate":"01/01/1978","noVariants":true},{"id":982,"country":"CL","sex":"M","name":"Emilio León Rojas","first":"Emilio","surname":"León","age":71,"birthDate":"08/06/1955","noVariants":true},{"id":983,"country":"CL","sex":"F","name":"Mariela Ojeda Bustos","first":"Mariela","surname":"Ojeda","age":32,"birthDate":"15/02/1994","noVariants":true},{"id":984,"country":"CL","sex":"M","name":"Iván Ojeda Bravo","first":"Iván","surname":"Ojeda","age":55,"birthDate":"22/07/1971","noVariants":true},{"id":985,"country":"CL","sex":"F","name":"Solange Astudillo Yáñez","first":"Solange","surname":"Astudillo","age":78,"birthDate":"02/03/1948","noVariants":true},{"id":986,"country":"CL","sex":"M","name":"Vicente Astudillo Valdivia","first":"Vicente","surname":"Astudillo","age":39,"birthDate":"09/08/1987","noVariants":true},{"id":987,"country":"CL","sex":"F","name":"Ingrid González Medina","first":"Ingrid","surname":"González","age":62,"birthDate":"16/04/1964","noVariants":true},{"id":988,"country":"CL","sex":"M","name":"Rolando González Campos","first":"Rolando","surname":"González","age":23,"birthDate":"23/09/2003","noVariants":true},{"id":989,"country":"CL","sex":"F","name":"Carolina Marin Hormazábal","first":"Carolina","surname":"Marin","age":46,"birthDate":"03/05/1980","noVariants":true},{"id":990,"country":"CL","sex":"M","name":"Omar Marin Silva","first":"Omar","surname":"Marin","age":69,"birthDate":"10/01/1957","noVariants":true},{"id":991,"country":"CL","sex":"F","name":"Esther Pinilla Rivas","first":"Esther","surname":"Pinilla","age":30,"birthDate":"17/06/1996","noVariants":true},{"id":992,"country":"CL","sex":"M","name":"Alex Pinilla Cares","first":"Alex","surname":"Pinilla","age":53,"birthDate":"24/02/1973","noVariants":true},{"id":993,"country":"CL","sex":"F","name":"Gladys Campos Veloso","first":"Gladys","surname":"Campos","age":76,"birthDate":"04/07/1950","noVariants":true},{"id":994,"country":"CL","sex":"M","name":"Antonio Campos Arce","first":"Antonio","surname":"Campos","age":37,"birthDate":"11/03/1989","noVariants":true},{"id":995,"country":"CL","sex":"F","name":"Norma Hormazábal Albarrán","first":"Norma","surname":"Hormazábal","age":60,"birthDate":"18/08/1966","noVariants":true},{"id":996,"country":"CL","sex":"M","name":"Benjamín Hormazábal Fuentes","first":"Benjamín","surname":"Hormazábal","age":21,"birthDate":"25/04/2005","noVariants":true},{"id":997,"country":"CL","sex":"F","name":"Aida Molina Pino","first":"Aida","surname":"Molina","age":44,"birthDate":"05/09/1982","noVariants":true},{"id":998,"country":"CL","sex":"M","name":"David Molina Lagos","first":"David","surname":"Molina","age":67,"birthDate":"12/05/1959","noVariants":true},{"id":999,"country":"CL","sex":"F","name":"Carmen Sanhueza Aravena","first":"Carmen","surname":"Sanhueza","age":28,"birthDate":"19/01/1998","noVariants":true},{"id":1000,"country":"CL","sex":"M","name":"Héctor Sanhueza Olivares","first":"Héctor","surname":"Sanhueza","age":51,"birthDate":"26/06/1975","noVariants":true},{"id":1001,"country":"CL","sex":"F","name":"Pilar Duarte Garrido","first":"Pilar","surname":"Duarte","age":74,"birthDate":"06/02/1952","noVariants":true},{"id":1002,"country":"CL","sex":"M","name":"Guillermo Duarte Zúñiga","first":"Guillermo","surname":"Duarte","age":35,"birthDate":"13/07/1991","noVariants":true},{"id":1003,"country":"CL","sex":"F","name":"Sonia Lizama Soto","first":"Sonia","surname":"Lizama","age":58,"birthDate":"20/03/1968","noVariants":true},{"id":1004,"country":"CL","sex":"M","name":"Cristián Lizama Soto","first":"Cristián","surname":"Lizama","age":81,"birthDate":"27/08/1945","noVariants":true},{"id":1005,"country":"CL","sex":"F","name":"Susana Olivares Moya","first":"Susana","surname":"Olivares","age":42,"birthDate":"07/04/1984","noVariants":true},{"id":1006,"country":"CL","sex":"M","name":"Rafael Olivares Millar","first":"Rafael","surname":"Olivares","age":65,"birthDate":"14/09/1961","noVariants":true},{"id":1007,"country":"PE","sex":"M","name":"Marcelo González Opazo","first":"Marcelo","surname":"González","age":53,"birthDate":"22/07/1973","noVariants":true,"lookalikeOf":930},{"id":1008,"country":"IT","sex":"M","name":"Felipe Pinilla Molina","first":"Felipe","surname":"Pinilla","age":21,"birthDate":"23/09/2005","noVariants":true,"lookalikeOf":934},{"id":1009,"country":"DE","sex":"M","name":"Diego Hormazábal Ahumada","first":"Diego","surname":"Hormazábal","age":51,"birthDate":"24/02/1975","noVariants":true,"lookalikeOf":938},{"id":1010,"country":"CL","sex":"M","name":"Emilio Sanhueza Parra","first":"Emilio","surname":"Sanhueza","age":81,"birthDate":"25/04/1945","noVariants":true,"lookalikeOf":942},{"id":1011,"country":"CL","sex":"M","name":"Vicente Lizama Maturana","first":"Vicente","surname":"Lizama","age":49,"birthDate":"26/06/1977","noVariants":true,"lookalikeOf":946},{"id":1012,"country":"CL","sex":"M","name":"Omar Ávalos Aguirre","first":"Omar","surname":"Ávalos","age":79,"birthDate":"27/08/1947","noVariants":true,"lookalikeOf":950},{"id":1013,"country":"CL","sex":"M","name":"Antonio Meza Painemal","first":"Antonio","surname":"Meza","age":47,"birthDate":"01/01/1979","noVariants":true,"lookalikeOf":954},{"id":1014,"country":"CL","sex":"M","name":"David Cid Riquelme","first":"David","surname":"Cid","age":77,"birthDate":"02/03/1949","noVariants":true,"lookalikeOf":958},{"id":1015,"country":"CL","sex":"M","name":"Guillermo Montecinos Carmona","first":"Guillermo","surname":"Montecinos","age":45,"birthDate":"03/05/1981","noVariants":true,"lookalikeOf":962},{"id":1016,"country":"CL","sex":"M","name":"Rafael Farfán Navarrete","first":"Rafael","surname":"Farfán","age":75,"birthDate":"04/07/1951","noVariants":true,"lookalikeOf":966},{"id":1017,"country":"CL","sex":"M","name":"Marcelo Ovalle Orrego","first":"Marcelo","surname":"Ovalle","age":43,"birthDate":"05/09/1983","noVariants":true,"lookalikeOf":970},{"id":1018,"country":"CL","sex":"M","name":"Felipe Hermosilla Cárcamo","first":"Felipe","surname":"Hermosilla","age":73,"birthDate":"06/02/1953","noVariants":true,"lookalikeOf":974},{"id":1019,"country":"CL","sex":"M","name":"Diego Salgado Barrientos","first":"Diego","surname":"Salgado","age":41,"birthDate":"07/04/1985","noVariants":true,"lookalikeOf":978},{"id":1020,"country":"CL","sex":"M","name":"Emilio León Rojas","first":"Emilio","surname":"León","age":71,"birthDate":"08/06/1955","noVariants":true,"lookalikeOf":982},{"id":1021,"country":"CL","sex":"M","name":"Vicente Astudillo Valdivia","first":"Vicente","surname":"Astudillo","age":39,"birthDate":"09/08/1987","noVariants":true,"lookalikeOf":986},{"id":1022,"country":"CL","sex":"M","name":"Omar Marin Silva","first":"Omar","surname":"Marin","age":69,"birthDate":"10/01/1957","noVariants":true,"lookalikeOf":990},{"id":1023,"country":"CL","sex":"M","name":"Antonio Campos Arce","first":"Antonio","surname":"Campos","age":37,"birthDate":"11/03/1989","noVariants":true,"lookalikeOf":994},{"id":1024,"country":"CL","sex":"M","name":"David Molina Lagos","first":"David","surname":"Molina","age":67,"birthDate":"12/05/1959","noVariants":true,"lookalikeOf":998},{"id":1025,"country":"CL","sex":"M","name":"Guillermo Duarte Zúñiga","first":"Guillermo","surname":"Duarte","age":35,"birthDate":"13/07/1991","noVariants":true,"lookalikeOf":1002},{"id":1026,"country":"CL","sex":"M","name":"Rafael Olivares Millar","first":"Rafael","surname":"Olivares","age":65,"birthDate":"14/09/1961","noVariants":true,"lookalikeOf":1006},{"id":1027,"country":"VE","sex":"F","name":"Yelitza Rivas","first":"Yelitza","surname":"Rivas","age":24,"birthDate":"01/01/2002","noVariants":true},{"id":1028,"country":"VE","sex":"M","name":"Oswaldo Acosta","first":"Oswaldo","surname":"Acosta","age":57,"birthDate":"08/06/1969","noVariants":true},{"id":1029,"country":"VE","sex":"F","name":"Dayana Farías","first":"Dayana","surname":"Farías","age":39,"birthDate":"15/02/1987","noVariants":true},{"id":1030,"country":"VE","sex":"M","name":"Reinaldo Lugo","first":"Reinaldo","surname":"Lugo","age":72,"birthDate":"22/07/1954","noVariants":true},{"id":1031,"country":"VE","sex":"F","name":"Norka Salcedo","first":"Norka","surname":"Salcedo","age":48,"birthDate":"02/03/1978","noVariants":true},{"id":1032,"country":"VE","sex":"M","name":"Wilmer Paredes","first":"Wilmer","surname":"Paredes","age":31,"birthDate":"09/08/1995","noVariants":true},{"id":1033,"country":"VE","sex":"F","name":"Zoraida León","first":"Zoraida","surname":"León","age":66,"birthDate":"16/04/1960","noVariants":true},{"id":1034,"country":"PE","sex":"M","name":"Julio Quispe","first":"Julio","surname":"Quispe","age":57,"birthDate":"23/09/1969","noVariants":true},{"id":1035,"country":"PE","sex":"F","name":"Renata Huamán","first":"Renata","surname":"Huamán","age":39,"birthDate":"03/05/1987","noVariants":true},{"id":1036,"country":"PE","sex":"M","name":"Rolando Salas","first":"Rolando","surname":"Salas","age":72,"birthDate":"10/01/1954","noVariants":true},{"id":1037,"country":"PE","sex":"F","name":"Edith Condori","first":"Edith","surname":"Condori","age":48,"birthDate":"17/06/1978","noVariants":true},{"id":1038,"country":"PE","sex":"M","name":"Jimmy Poma","first":"Jimmy","surname":"Poma","age":31,"birthDate":"24/02/1995","noVariants":true},{"id":1039,"country":"PE","sex":"F","name":"Alicia Cáceres","first":"Alicia","surname":"Cáceres","age":66,"birthDate":"04/07/1960","noVariants":true},{"id":1040,"country":"PE","sex":"M","name":"Elías Yupanqui","first":"Elías","surname":"Yupanqui","age":24,"birthDate":"11/03/2002","noVariants":true},{"id":1041,"country":"BO","sex":"F","name":"Ximena Choque","first":"Ximena","surname":"Choque","age":39,"birthDate":"18/08/1987","noVariants":true},{"id":1042,"country":"BO","sex":"M","name":"Ramiro Mamani","first":"Ramiro","surname":"Mamani","age":72,"birthDate":"25/04/1954","noVariants":true},{"id":1043,"country":"BO","sex":"F","name":"Celia Apaza","first":"Celia","surname":"Apaza","age":48,"birthDate":"05/09/1978","noVariants":true},{"id":1044,"country":"BO","sex":"M","name":"Álvaro Flores","first":"Álvaro","surname":"Flores","age":31,"birthDate":"12/05/1995","noVariants":true},{"id":1045,"country":"BO","sex":"F","name":"Noelia Colque","first":"Noelia","surname":"Colque","age":66,"birthDate":"19/01/1960","noVariants":true},{"id":1046,"country":"BO","sex":"M","name":"Ismael Vargas","first":"Ismael","surname":"Vargas","age":24,"birthDate":"26/06/2002","noVariants":true},{"id":1047,"country":"BO","sex":"F","name":"Rosmery Soria","first":"Rosmery","surname":"Soria","age":57,"birthDate":"06/02/1969","noVariants":true},{"id":1048,"country":"IT","sex":"M","name":"Carlo Bellini","first":"Carlo","surname":"Bellini","age":72,"birthDate":"13/07/1954","noVariants":true},{"id":1049,"country":"IT","sex":"F","name":"Giorgia Moretti","first":"Giorgia","surname":"Moretti","age":48,"birthDate":"20/03/1978","noVariants":true},{"id":1050,"country":"IT","sex":"M","name":"Elio Conti","first":"Elio","surname":"Conti","age":31,"birthDate":"27/08/1995","noVariants":true},{"id":1051,"country":"IT","sex":"F","name":"Daria Rinaldi","first":"Daria","surname":"Rinaldi","age":66,"birthDate":"07/04/1960","noVariants":true},{"id":1052,"country":"IT","sex":"M","name":"Marco Ferraro","first":"Marco","surname":"Ferraro","age":24,"birthDate":"14/09/2002","noVariants":true},{"id":1053,"country":"IT","sex":"F","name":"Paola Greco","first":"Paola","surname":"Greco","age":57,"birthDate":"21/05/1969","noVariants":true},{"id":1054,"country":"IT","sex":"M","name":"Luca Romano","first":"Luca","surname":"Romano","age":39,"birthDate":"01/01/1987","noVariants":true},{"id":1055,"country":"HT","sex":"F","name":"Nadège Pierre","first":"Nadège","surname":"Pierre","age":48,"birthDate":"08/06/1978","noVariants":true},{"id":1056,"country":"HT","sex":"M","name":"Frantz Joseph","first":"Frantz","surname":"Joseph","age":31,"birthDate":"15/02/1995","noVariants":true},{"id":1057,"country":"HT","sex":"F","name":"Mireille Jean","first":"Mireille","surname":"Jean","age":66,"birthDate":"22/07/1960","noVariants":true},{"id":1058,"country":"HT","sex":"M","name":"Lucien Augustin","first":"Lucien","surname":"Augustin","age":24,"birthDate":"02/03/2002","noVariants":true},{"id":1059,"country":"HT","sex":"F","name":"Solange Noel","first":"Solange","surname":"Noel","age":57,"birthDate":"09/08/1969","noVariants":true},{"id":1060,"country":"HT","sex":"M","name":"Thierry Baptiste","first":"Thierry","surname":"Baptiste","age":39,"birthDate":"16/04/1987","noVariants":true},{"id":1061,"country":"HT","sex":"F","name":"Esther Laurent","first":"Esther","surname":"Laurent","age":72,"birthDate":"23/09/1954","noVariants":true},{"id":1062,"country":"DE","sex":"M","name":"Jan Weber","first":"Jan","surname":"Weber","age":31,"birthDate":"03/05/1995","noVariants":true},{"id":1063,"country":"DE","sex":"F","name":"Klara Richter","first":"Klara","surname":"Richter","age":66,"birthDate":"10/01/1960","noVariants":true},{"id":1064,"country":"DE","sex":"M","name":"Peter Hoffmann","first":"Peter","surname":"Hoffmann","age":24,"birthDate":"17/06/2002","noVariants":true},{"id":1065,"country":"DE","sex":"F","name":"Lena Becker","first":"Lena","surname":"Becker","age":57,"birthDate":"24/02/1969","noVariants":true},{"id":1066,"country":"DE","sex":"M","name":"Heiko Vogel","first":"Heiko","surname":"Vogel","age":39,"birthDate":"04/07/1987","noVariants":true},{"id":1067,"country":"DE","sex":"F","name":"Rosa Braun","first":"Rosa","surname":"Braun","age":72,"birthDate":"11/03/1954","noVariants":true},{"id":1068,"country":"DE","sex":"M","name":"Gerd Fischer","first":"Gerd","surname":"Fischer","age":48,"birthDate":"18/08/1978","noVariants":true},{"id":1069,"country":"AR","sex":"F","name":"Malena Sosa","first":"Malena","surname":"Sosa","age":66,"birthDate":"25/04/1960","noVariants":true},{"id":1070,"country":"AR","sex":"M","name":"Leandro Pereyra","first":"Leandro","surname":"Pereyra","age":24,"birthDate":"05/09/2002","noVariants":true},{"id":1071,"country":"AR","sex":"F","name":"Agustina Paz","first":"Agustina","surname":"Paz","age":57,"birthDate":"12/05/1969","noVariants":true},{"id":1072,"country":"AR","sex":"M","name":"Gonzalo Benítez","first":"Gonzalo","surname":"Benítez","age":39,"birthDate":"19/01/1987","noVariants":true},{"id":1073,"country":"AR","sex":"F","name":"Graciela Funes","first":"Graciela","surname":"Funes","age":72,"birthDate":"26/06/1954","noVariants":true},{"id":1074,"country":"AR","sex":"M","name":"Esteban Molina","first":"Esteban","surname":"Molina","age":48,"birthDate":"06/02/1978","noVariants":true},{"id":1075,"country":"AR","sex":"F","name":"Romina Duarte","first":"Romina","surname":"Duarte","age":31,"birthDate":"13/07/1995","noVariants":true},{"id":1076,"country":"VE","sex":"F","name":"Yelitza Rivas","first":"Yelitza","surname":"Rivas","age":24,"birthDate":"01/01/2002","noVariants":true,"lookalikeOf":1027},{"id":1077,"country":"VE","sex":"F","name":"Dayana Farías","first":"Dayana","surname":"Farías","age":39,"birthDate":"15/02/1987","noVariants":true,"lookalikeOf":1029},{"id":1078,"country":"VE","sex":"M","name":"Reinaldo Lugo","first":"Reinaldo","surname":"Lugo","age":72,"birthDate":"22/07/1954","noVariants":true,"lookalikeOf":1030},{"id":1079,"country":"PE","sex":"M","name":"Julio Quispe","first":"Julio","surname":"Quispe","age":57,"birthDate":"23/09/1969","noVariants":true,"lookalikeOf":1034},{"id":1080,"country":"PE","sex":"M","name":"Rolando Salas","first":"Rolando","surname":"Salas","age":72,"birthDate":"10/01/1954","noVariants":true,"lookalikeOf":1036},{"id":1081,"country":"PE","sex":"F","name":"Edith Condori","first":"Edith","surname":"Condori","age":48,"birthDate":"17/06/1978","noVariants":true,"lookalikeOf":1037},{"id":1082,"country":"BO","sex":"F","name":"Ximena Choque","first":"Ximena","surname":"Choque","age":39,"birthDate":"18/08/1987","noVariants":true,"lookalikeOf":1041},{"id":1083,"country":"BO","sex":"F","name":"Celia Apaza","first":"Celia","surname":"Apaza","age":48,"birthDate":"05/09/1978","noVariants":true,"lookalikeOf":1043},{"id":1084,"country":"BO","sex":"M","name":"Álvaro Flores","first":"Álvaro","surname":"Flores","age":31,"birthDate":"12/05/1995","noVariants":true,"lookalikeOf":1044},{"id":1085,"country":"IT","sex":"M","name":"Carlo Bellini","first":"Carlo","surname":"Bellini","age":72,"birthDate":"13/07/1954","noVariants":true,"lookalikeOf":1048},{"id":1086,"country":"IT","sex":"M","name":"Elio Conti","first":"Elio","surname":"Conti","age":31,"birthDate":"27/08/1995","noVariants":true,"lookalikeOf":1050},{"id":1087,"country":"IT","sex":"F","name":"Daria Rinaldi","first":"Daria","surname":"Rinaldi","age":66,"birthDate":"07/04/1960","noVariants":true,"lookalikeOf":1051},{"id":1088,"country":"HT","sex":"F","name":"Nadège Pierre","first":"Nadège","surname":"Pierre","age":48,"birthDate":"08/06/1978","noVariants":true,"lookalikeOf":1055},{"id":1089,"country":"HT","sex":"F","name":"Mireille Jean","first":"Mireille","surname":"Jean","age":66,"birthDate":"22/07/1960","noVariants":true,"lookalikeOf":1057},{"id":1090,"country":"HT","sex":"M","name":"Lucien Augustin","first":"Lucien","surname":"Augustin","age":24,"birthDate":"02/03/2002","noVariants":true,"lookalikeOf":1058},{"id":1091,"country":"DE","sex":"M","name":"Jan Weber","first":"Jan","surname":"Weber","age":31,"birthDate":"03/05/1995","noVariants":true,"lookalikeOf":1062},{"id":1092,"country":"DE","sex":"M","name":"Peter Hoffmann","first":"Peter","surname":"Hoffmann","age":24,"birthDate":"17/06/2002","noVariants":true,"lookalikeOf":1064},{"id":1093,"country":"DE","sex":"F","name":"Lena Becker","first":"Lena","surname":"Becker","age":57,"birthDate":"24/02/1969","noVariants":true,"lookalikeOf":1065},{"id":1094,"country":"AR","sex":"F","name":"Malena Sosa","first":"Malena","surname":"Sosa","age":66,"birthDate":"25/04/1960","noVariants":true,"lookalikeOf":1069},{"id":1095,"country":"AR","sex":"F","name":"Agustina Paz","first":"Agustina","surname":"Paz","age":57,"birthDate":"12/05/1969","noVariants":true,"lookalikeOf":1071},{"id":1096,"country":"AR","sex":"M","name":"Gonzalo Benítez","first":"Gonzalo","surname":"Benítez","age":39,"birthDate":"19/01/1987","noVariants":true,"lookalikeOf":1072},{"id":1097,"country":"BR","sex":"M","name":"João Costa","first":"João","surname":"Costa","age":21,"birthDate":"01/01/2005","noVariants":true},{"id":1098,"country":"BR","sex":"F","name":"Mariana Luz","first":"Mariana","surname":"Luz","age":24,"birthDate":"08/06/2002","noVariants":true},{"id":1099,"country":"BR","sex":"M","name":"Paulo Santos","first":"Paulo","surname":"Santos","age":62,"birthDate":"15/02/1964","noVariants":true},{"id":1100,"country":"BR","sex":"F","name":"Beatriz Lima","first":"Beatriz","surname":"Lima","age":51,"birthDate":"22/07/1975","noVariants":true},{"id":1101,"country":"BR","sex":"M","name":"Rafael Souza","first":"Rafael","surname":"Souza","age":34,"birthDate":"02/03/1992","noVariants":true},{"id":1102,"country":"BR","sex":"F","name":"Luciana Rocha","first":"Luciana","surname":"Rocha","age":65,"birthDate":"09/08/1961","noVariants":true},{"id":1103,"country":"BR","sex":"M","name":"Antônio Alves","first":"Antônio","surname":"Alves","age":74,"birthDate":"16/04/1952","noVariants":true},{"id":1104,"country":"BR","sex":"F","name":"Camila Nunes","first":"Camila","surname":"Nunes","age":37,"birthDate":"23/09/1989","noVariants":true},{"id":1105,"country":"BR","sex":"M","name":"Diego Melo","first":"Diego","surname":"Melo","age":48,"birthDate":"03/05/1978","noVariants":true},{"id":1106,"country":"BR","sex":"F","name":"Helena Dias","first":"Helena","surname":"Dias","age":77,"birthDate":"10/01/1949","noVariants":true},{"id":1107,"country":"US","sex":"M","name":"Ethan Brooks","first":"Ethan","surname":"Brooks","age":21,"birthDate":"17/06/2005","noVariants":true},{"id":1108,"country":"US","sex":"F","name":"Madison Reed","first":"Madison","surname":"Reed","age":24,"birthDate":"24/02/2002","noVariants":true},{"id":1109,"country":"US","sex":"M","name":"Walter Hayes","first":"Walter","surname":"Hayes","age":74,"birthDate":"04/07/1952","noVariants":true},{"id":1110,"country":"US","sex":"F","name":"Aaliyah Cole","first":"Aaliyah","surname":"Cole","age":37,"birthDate":"11/03/1989","noVariants":true},{"id":1111,"country":"US","sex":"M","name":"Caleb Morgan","first":"Caleb","surname":"Morgan","age":34,"birthDate":"18/08/1992","noVariants":true},{"id":1112,"country":"US","sex":"F","name":"Susan Parker","first":"Susan","surname":"Parker","age":65,"birthDate":"25/04/1961","noVariants":true},{"id":1113,"country":"US","sex":"M","name":"Marcus Hill","first":"Marcus","surname":"Hill","age":48,"birthDate":"05/09/1978","noVariants":true},{"id":1114,"country":"US","sex":"F","name":"Ashley Walker","first":"Ashley","surname":"Walker","age":37,"birthDate":"12/05/1989","noVariants":true},{"id":1115,"country":"US","sex":"M","name":"Frank Turner","first":"Frank","surname":"Turner","age":62,"birthDate":"19/01/1964","noVariants":true},{"id":1116,"country":"US","sex":"F","name":"Grace Wilson","first":"Grace","surname":"Wilson","age":24,"birthDate":"26/06/2002","noVariants":true},{"id":1117,"country":"HT","sex":"M","name":"Jean Desrosiers","first":"Jean","surname":"Desrosiers","age":21,"birthDate":"06/02/2005","noVariants":true},{"id":1118,"country":"HT","sex":"F","name":"Fabienne Louis","first":"Fabienne","surname":"Louis","age":37,"birthDate":"13/07/1989","noVariants":true},{"id":1119,"country":"HT","sex":"M","name":"Patrick Célestin","first":"Patrick","surname":"Célestin","age":74,"birthDate":"20/03/1952","noVariants":true},{"id":1120,"country":"HT","sex":"F","name":"Roseline Michel","first":"Roseline","surname":"Michel","age":65,"birthDate":"27/08/1961","noVariants":true},{"id":1121,"country":"HT","sex":"M","name":"Emmanuel Dorval","first":"Emmanuel","surname":"Dorval","age":48,"birthDate":"07/04/1978","noVariants":true},{"id":1122,"country":"CN","sex":"M","name":"Li Wei","first":"Wei","surname":"Li","age":51,"birthDate":"14/09/1975","noVariants":true},{"id":1123,"country":"CN","sex":"F","name":"Chen Mei","first":"Mei","surname":"Chen","age":24,"birthDate":"21/05/2002","noVariants":true},{"id":1124,"country":"BR","sex":"M","name":"João Costa","first":"João","surname":"Costa","age":21,"birthDate":"01/01/2005","noVariants":true,"lookalikeOf":1097},{"id":1125,"country":"US","sex":"M","name":"Ethan Brooks","first":"Ethan","surname":"Brooks","age":21,"birthDate":"17/06/2005","noVariants":true,"lookalikeOf":1107},{"id":1126,"country":"HT","sex":"M","name":"Jean Desrosiers","first":"Jean","surname":"Desrosiers","age":21,"birthDate":"06/02/2005","noVariants":true,"lookalikeOf":1117},{"id":1127,"country":"CN","sex":"M","name":"Li Wei","first":"Wei","surname":"Li","age":51,"birthDate":"14/09/1975","noVariants":true,"lookalikeOf":1122},{"id":1128,"country":"VE","sex":"F","name":"Luisana Rondón","first":"Luisana","surname":"Rondón","age":22,"birthDate":"01/01/2004","noVariants":true},{"id":1129,"country":"VE","sex":"M","name":"Yorman Brito","first":"Yorman","surname":"Brito","age":47,"birthDate":"08/06/1979","noVariants":true},{"id":1130,"country":"VE","sex":"F","name":"Maribel Cedeño","first":"Maribel","surname":"Cedeño","age":68,"birthDate":"15/02/1958","noVariants":true},{"id":1131,"country":"VE","sex":"M","name":"Edixon Solano","first":"Edixon","surname":"Solano","age":31,"birthDate":"22/07/1995","noVariants":true},{"id":1132,"country":"VE","sex":"F","name":"Carolina Vivas","first":"Carolina","surname":"Vivas","age":55,"birthDate":"02/03/1971","noVariants":true},{"id":1133,"country":"VE","sex":"M","name":"Gregorio Uzcátegui","first":"Gregorio","surname":"Uzcátegui","age":75,"birthDate":"09/08/1951","noVariants":true},{"id":1134,"country":"VE","sex":"F","name":"Yamileth Mena","first":"Yamileth","surname":"Mena","age":26,"birthDate":"16/04/2000","noVariants":true},{"id":1135,"country":"VE","sex":"M","name":"Jhonatan Leal","first":"Jhonatan","surname":"Leal","age":42,"birthDate":"23/09/1984","noVariants":true},{"id":1136,"country":"BO","sex":"F","name":"Marisol Ticona","first":"Marisol","surname":"Ticona","age":61,"birthDate":"03/05/1965","noVariants":true},{"id":1137,"country":"BO","sex":"M","name":"Víctor Chambi","first":"Víctor","surname":"Chambi","age":35,"birthDate":"10/01/1991","noVariants":true},{"id":1138,"country":"BO","sex":"F","name":"Lidia Huanca","first":"Lidia","surname":"Huanca","age":22,"birthDate":"17/06/2004","noVariants":true},{"id":1139,"country":"BO","sex":"M","name":"Saúl Limachi","first":"Saúl","surname":"Limachi","age":47,"birthDate":"24/02/1979","noVariants":true},{"id":1140,"country":"BO","sex":"F","name":"Elena Nina","first":"Elena","surname":"Nina","age":68,"birthDate":"04/07/1958","noVariants":true},{"id":1141,"country":"BO","sex":"M","name":"Dante Arce","first":"Dante","surname":"Arce","age":31,"birthDate":"11/03/1995","noVariants":true},{"id":1142,"country":"BO","sex":"F","name":"Patricia Copa","first":"Patricia","surname":"Copa","age":55,"birthDate":"18/08/1971","noVariants":true},{"id":1143,"country":"BO","sex":"M","name":"Rubén Chura","first":"Rubén","surname":"Chura","age":75,"birthDate":"25/04/1951","noVariants":true},{"id":1144,"country":"BO","sex":"F","name":"Verónica Quisbert","first":"Verónica","surname":"Quisbert","age":26,"birthDate":"05/09/2000","noVariants":true},{"id":1145,"country":"BO","sex":"M","name":"Felipe Mercado","first":"Felipe","surname":"Mercado","age":42,"birthDate":"12/05/1984","noVariants":true},{"id":1146,"country":"PE","sex":"F","name":"Carmen Palomino","first":"Carmen","surname":"Palomino","age":61,"birthDate":"19/01/1965","noVariants":true},{"id":1147,"country":"PE","sex":"M","name":"Héctor Vilca","first":"Héctor","surname":"Vilca","age":35,"birthDate":"26/06/1991","noVariants":true},{"id":1148,"country":"PE","sex":"F","name":"Nadia Torres","first":"Nadia","surname":"Torres","age":22,"birthDate":"06/02/2004","noVariants":true},{"id":1149,"country":"PE","sex":"M","name":"Roberto Cusi","first":"Roberto","surname":"Cusi","age":47,"birthDate":"13/07/1979","noVariants":true},{"id":1150,"country":"PE","sex":"F","name":"Teresa Araujo","first":"Teresa","surname":"Araujo","age":68,"birthDate":"20/03/1958","noVariants":true},{"id":1151,"country":"AR","sex":"F","name":"Julieta Ferreyra","first":"Julieta","surname":"Ferreyra","age":31,"birthDate":"27/08/1995","noVariants":true},{"id":1152,"country":"AR","sex":"M","name":"Facundo Vera","first":"Facundo","surname":"Vera","age":55,"birthDate":"07/04/1971","noVariants":true},{"id":1153,"country":"AR","sex":"F","name":"Silvia Carrizo","first":"Silvia","surname":"Carrizo","age":75,"birthDate":"14/09/1951","noVariants":true},{"id":1154,"country":"AR","sex":"M","name":"Hernán Ibarra","first":"Hernán","surname":"Ibarra","age":26,"birthDate":"21/05/2000","noVariants":true},{"id":1155,"country":"HT","sex":"M","name":"Benoît Saintil","first":"Benoît","surname":"Saintil","age":42,"birthDate":"01/01/1984","noVariants":true},{"id":1156,"country":"HT","sex":"M","name":"Maxime André","first":"Maxime","surname":"André","age":61,"birthDate":"08/06/1965","noVariants":true},{"id":1157,"country":"HT","sex":"F","name":"Clarisse Toussaint","first":"Clarisse","surname":"Toussaint","age":35,"birthDate":"15/02/1991","noVariants":true},{"id":1158,"country":"CO","sex":"F","name":"Valentina Ospina","first":"Valentina","surname":"Ospina","age":22,"birthDate":"22/07/2004","noVariants":true},{"id":1159,"country":"CO","sex":"M","name":"Jairo Bermúdez","first":"Jairo","surname":"Bermúdez","age":47,"birthDate":"02/03/1979","noVariants":true},{"id":1160,"country":"CO","sex":"F","name":"Diana Mosquera","first":"Diana","surname":"Mosquera","age":68,"birthDate":"09/08/1958","noVariants":true},{"id":1161,"country":"CO","sex":"M","name":"Orlando Pineda","first":"Orlando","surname":"Pineda","age":31,"birthDate":"16/04/1995","noVariants":true},{"id":1162,"country":"CO","sex":"F","name":"Sandra Caicedo","first":"Sandra","surname":"Caicedo","age":55,"birthDate":"23/09/1971","noVariants":true},{"id":1163,"country":"CO","sex":"M","name":"Camilo Restrepo","first":"Camilo","surname":"Restrepo","age":75,"birthDate":"03/05/1951","noVariants":true},{"id":1164,"country":"CO","sex":"F","name":"Gloria Buitrago","first":"Gloria","surname":"Buitrago","age":26,"birthDate":"10/01/2000","noVariants":true},{"id":1165,"country":"CO","sex":"M","name":"Andrés Lozano","first":"Andrés","surname":"Lozano","age":42,"birthDate":"17/06/1984","noVariants":true},{"id":1166,"country":"CO","sex":"F","name":"Yuliana Rentería","first":"Yuliana","surname":"Rentería","age":61,"birthDate":"24/02/1965","noVariants":true},{"id":1167,"country":"CO","sex":"M","name":"Hugo Cárdenas","first":"Hugo","surname":"Cárdenas","age":35,"birthDate":"04/07/1991","noVariants":true},{"id":1168,"country":"CO","sex":"F","name":"Paola Salazar","first":"Paola","surname":"Salazar","age":22,"birthDate":"11/03/2004","noVariants":true},{"id":1169,"country":"CO","sex":"M","name":"Mauricio Cuéllar","first":"Mauricio","surname":"Cuéllar","age":47,"birthDate":"18/08/1979","noVariants":true},{"id":1170,"country":"EC","sex":"F","name":"Daniela Cevallos","first":"Daniela","surname":"Cevallos","age":68,"birthDate":"25/04/1958","noVariants":true},{"id":1171,"country":"EC","sex":"M","name":"Cristian Toapanta","first":"Cristian","surname":"Toapanta","age":31,"birthDate":"05/09/1995","noVariants":true},{"id":1172,"country":"EC","sex":"F","name":"Rosa Iza","first":"Rosa","surname":"Iza","age":55,"birthDate":"12/05/1971","noVariants":true},{"id":1173,"country":"EC","sex":"M","name":"Byron Zambrano","first":"Byron","surname":"Zambrano","age":75,"birthDate":"19/01/1951","noVariants":true},{"id":1174,"country":"EC","sex":"F","name":"Mónica Lema","first":"Mónica","surname":"Lema","age":26,"birthDate":"26/06/2000","noVariants":true},{"id":1175,"country":"EC","sex":"M","name":"Nelson Quishpe","first":"Nelson","surname":"Quishpe","age":42,"birthDate":"06/02/1984","noVariants":true},{"id":1176,"country":"EC","sex":"F","name":"Viviana Minda","first":"Viviana","surname":"Minda","age":61,"birthDate":"13/07/1965","noVariants":true},{"id":1177,"country":"EC","sex":"M","name":"Wilson Paredes","first":"Wilson","surname":"Paredes","age":35,"birthDate":"20/03/1991","noVariants":true},{"id":1178,"country":"CL","sex":"M","name":"Rigoberto Cárcamo Núñez","first":"Rigoberto","surname":"Cárcamo","age":41,"birthDate":"17/06/1985","noVariants":true,"special":true},{"id":1179,"country":"CL","sex":"F","name":"Marcela Peñailillo Vargas","first":"Marcela","surname":"Peñailillo","age":39,"birthDate":"02/09/1987","noVariants":true,"special":true},{"id":1180,"country":"CL","sex":"F","name":"Hortensia Leiva Contreras","first":"Hortensia","surname":"Leiva","age":71,"birthDate":"21/03/1955","noVariants":true,"special":true},{"id":1181,"country":"CL","sex":"M","name":"Matías Orellana Bustos","first":"Matías","surname":"Orellana","age":29,"birthDate":"08/11/1997","noVariants":true,"special":true}]);
const NEW_CAST_START=600;
const NEW_CAST_RATE=0.3;
// Carnet alternativo (otra apariencia, huella NO coincidente) para casos de identidad falsa: id de ficha -> sufijo del archivo cast_NNN_<sufijo>.webp
const FAKE_CARNETS={618:'idfalso',630:'idfalso'};
// Variantes (ids 690–699 y 740–749): la persona del carnet es la base, pero se presenta con otro look. 20 % de las veces la huella NO coincide.
const VARIANT_IMPOSTOR_CHANCE=0.2;
const VARIANT_IMPOSTOR_KINDS=['correct','carvedilol','controlled','check','electronic','retainedCommon'];

// Prefer unseen portraits and keep the selected nationality when its catalog is exhausted.
function pickCatalogEntry(p,seen=[]){
 if(p.kind==='underage')return pickYoungPortrait(p,seen);
 if(p.kind==='fakeid'){
  const fsex=p.face==='male'?'M':'F';
  const fk=CAST600.filter(r=>FAKE_CARNETS[r.id]&&r.sex===fsex&&!seen.includes(r.id));
  if(fk.length&&Math.random()<(fsex==='M'?1:0.5))return fk[Math.floor(Math.random()*fk.length)];
 }
 const code=p.nationalityCode||'CL';
 const sex=p.face==='male'?'M':'F';
 const nbRes=neighborReserved();let country=CAST600.filter(r=>r.country===code&&!r.pending&&!r.special&&!r.minorOnly&&!nbRes.has(r.id)&&(!p.appearanceStyle||r.lookalikeOf!=null)&&!(p.kind==='fakeid'&&r.lookalikeOf!=null));
 if(p.appearanceStyle&&!country.filter(r=>r.sex===sex).length)country=CAST600.filter(r=>r.country==='CL'&&r.lookalikeOf!=null&&!r.pending&&!r.special&&!r.minorOnly);
 const seenKeys=new Set(seen.map(id=>{const r=CAST600[id];return r?(r.lookalikeOf??r.id):id}));
 const available=country.filter(r=>!seenKeys.has(r.lookalikeOf??r.id));
 const candidates=available.length?available:country;
 const sameSex=candidates.filter(r=>r.sex===sex);
 const pool=sameSex.length?sameSex:candidates;

 const fresh=pool.filter(r=>r.id>=NEW_CAST_START&&!seenKeys.has(r.lookalikeOf??r.id));
 if(fresh.length&&Math.random()<NEW_CAST_RATE)return fresh[Math.floor(Math.random()*fresh.length)];
 return pool[Math.floor(Math.random()*pool.length)]||null;
}
const MINOR_BIRTH_DATE='09/09/2009';
const YOUNG_PORTRAIT_MAX_AGE=22;
const YOUNG_PORTRAITS=CAST600.filter(rec=>rec.age<=YOUNG_PORTRAIT_MAX_AGE&&!rec.pending&&!rec.special&&rec.lookalikeOf==null);
const YOUNG_FOREIGN_NATIONALITY_WEIGHTS=FOREIGN_NATIONALITY_WEIGHTS.filter(
 ([code])=>YOUNG_PORTRAITS.some(rec=>rec.country===code)
);
function pickYoungPortrait(p,seen){
 const sex=p.face==='male'?'M':'F';
 const country=YOUNG_PORTRAITS.filter(rec=>rec.country===p.nationalityCode);
 const candidates=country.length?country:YOUNG_PORTRAITS;
 const sameSex=candidates.filter(rec=>rec.sex===sex);
 const matching=sameSex.length?sameSex:candidates;
 const unused=matching.filter(rec=>!seen.includes(rec.id));
 const pool=unused.length?unused:matching;
 // Personaje fijo: el menor de edad es siempre Benjamín Hidalgo Carrasco (hijo de Óscar Hidalgo Campos).
 const benjamin=CAST600.find(rec=>rec&&rec.minorOnly);
 if(benjamin)return benjamin;
 return pool[(p.portraitSeed>>>0)%pool.length];
}
function catalogBirthDate(p,rec){
 return p.kind==='underage'?MINOR_BIRTH_DATE:rec.birthDate;
}
// El catálogo guarda solo el primer apellido; el carnet muestra los dos, como en la receta.
function catalogSurnames(rec){
 const name=String(rec.name||'').trim(),first=String(rec.first||'').trim();
 if(first&&name.startsWith(first+' ')){const rest=name.slice(first.length).trim();if(rest)return rest}
 return rec.surname;
}
function applyCatalogIdentity(p,rec,{preserveName=false}={}){
 if(!p||!rec)return;
 p.catalogId=rec.id;
 if(!preserveName){p.name=rec.name;p.firstNames=rec.first;p.surnames=catalogSurnames(rec);}
 p.nationalityCode=rec.country;
 p.face=rec.sex==='M'?'male':'female';
 p.birthDate=catalogBirthDate(p,rec);
 p.portraitModel=1000+rec.id;
 p.idPortraitModel=p.portraitModel;
 if(rec.lookalikeOf!=null&&p.kind!=='fakeid'){
  p.idCatalogId=rec.lookalikeOf;
  if(typeof p.variantImpostor!=='boolean')p.variantImpostor=VARIANT_IMPOSTOR_KINDS.includes(p.kind)&&Math.random()<VARIANT_IMPOSTOR_CHANCE;

 }else if(rec.lookalikeOf==null){delete p.idCatalogId;delete p.variantImpostor}
 if(p.kind==='fakeid'){
  delete p.fakeIdCarnetFile;if(FAKE_CARNETS[rec.id])p.fakeIdCarnetFile=`cast_${String(rec.id).padStart(3,'0')}_${FAKE_CARNETS[rec.id]}`;
  const alternatives=CAST600.filter(candidate=>candidate.id!==rec.id&&!candidate.pending&&!candidate.special&&!candidate.minorOnly&&candidate.lookalikeOf==null);
  const sameCountryAndSex=alternatives.filter(candidate=>candidate.country===rec.country&&candidate.sex===rec.sex);
  const sameSex=alternatives.filter(candidate=>candidate.sex===rec.sex);
  const pool=sameCountryAndSex.length?sameCountryAndSex:sameSex.length?sameSex:alternatives;
  const closest=pool.reduce((best,candidate)=>!best||Math.abs(candidate.age-rec.age)<Math.abs(best.age-rec.age)?candidate:best,null);
  if(closest){
   p.fakeIdCatalogId=closest.id;
   p.idPortraitModel=1000+closest.id;
  }else{
   delete p.fakeIdCatalogId;
   p.idPortraitModel=(rec.sex==='M'?MALE_BASES[0]:FEMALE_BASES[0])*20;
  }
 }
}
const STAGE_PORTRAIT_ALTERNATES=new Set([18,30,42,126,138,198,210,222,282,294,306,318,342,354,366,378,462,474,486,498,522,534,546,558,570,582,594]);
const PATIENT_ASSET_COUNT=320;
const FEMALE_BASES=[2,4,11,7,6,14,10,0];
const MALE_BASES=[3,5,9,15,12,13,1,8];
const PATIENT_AGES=[79,74,29,37,36,25,47,57,76,42,75,31,23,69,28,30];
function avatarSrc(model){
  const id=((Number(model)||0)%PATIENT_ASSET_COUNT+PATIENT_ASSET_COUNT)%PATIENT_ASSET_COUNT;
  return assetUrl(`assets/patients/patient_${String(id).padStart(3,'0')}.webp`);
}
function portraitImg(model,alt='Retrato ficticio del paciente',mode='stage'){
  const normalizedModel=mode==='id'?Math.floor(Number(model||0)/20)*20:model;
  const id=((Number(normalizedModel)||0)%PATIENT_ASSET_COUNT+PATIENT_ASSET_COUNT)%PATIENT_ASSET_COUNT;
  const key='patient_'+String(id).padStart(3,'0');
  const src=avatarSrc(normalizedModel);
  return `<img class="patient-portrait ${mode==='id'?'id-photo-pixel':''}" data-portrait="${key}" src="${src}" alt="${escapeText(alt)}" draggable="false" loading="eager">`;
}
function subjectPortrait(p,mode='stage'){
  if(p?.kind==='rufus')return `<img class="patient-portrait rufus-portrait" src="${assetUrl('assets/patients/rufus.webp')}" alt="Rufus" draggable="false">`;
  if(p?.kind==='sicolasMuros'){
   const file=mode==='id'?'sicolas-muros-id.webp':'sicolas-muros.webp';
   return `<img class="patient-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl('assets/patients/'+file)}" alt="Sicolás Muros" draggable="false">`;
  }
  if(p?.kind==='carabineros')return `<img class="patient-portrait carabineros-portrait" src="${assetUrl('assets/patients/carabineros.webp')}" alt="Cabo Azucarinas y Cabo Carahue" draggable="false">`;
  if(p?.jorge)return `<img class="patient-portrait jorge-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl(mode==='id'?'assets/patients/jorge_id.webp':'assets/patients/jorge.webp')}" alt="Jorge Cienfuegos Silva" draggable="false">`;
  if(p?.kind==='donVictor')return `<img class="patient-portrait don-victor-portrait" src="${assetUrl('assets/patients/don-victor.webp')}" alt="Don Invictus" draggable="false">`;
  if(p?.kind==='tuguelExpired'||p?.kind==='tuguelFake'){const asset=mode==='id'?'assets/patients/tuguel_id.webp':'assets/patients/tuguel_lacras.webp';return `<img class="patient-portrait tuguel-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl(asset)}" alt="Retrato de Tuguel Pagaba" draggable="false">`;}
  if(p?.kind==='cifunando'){const asset=mode==='id'?'assets/patients/cifunando_id.webp':'assets/patients/cifunando.webp';return `<img class="patient-portrait chemy-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl(asset)}" alt="Cifunando Feruentes Crack" draggable="false">`;}
  if(p?.kind==='gordon'){const st=Math.max(1,Math.min(7,Number(p.gordonVisit)||1));const asset=mode==='id'?'assets/patients/gordon_id.webp':`assets/patients/gordon_${st}.webp`;return `<img class="patient-portrait gordon-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl(asset)}" alt="Gordon Degadillo Barriga" draggable="false">`;}
  if(p?.kind==='veniai'){const asset=mode==='id'?'assets/patients/veniai_id.webp':'assets/patients/veniai.webp';return `<img class="patient-portrait veniai-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl(asset)}" alt="Veniai Rugoso" draggable="false">`;}
  if(p?.kind==='chemy'){const asset=mode==='id'?'assets/patients/chemy_id.webp':'assets/patients/chemy.webp';return `<img class="patient-portrait chemy-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl(asset)}" alt="Chemy Araucanía" draggable="false">`;}
  if(p?.kind==='clubNocturno'){const asset=mode==='id'?'assets/patients/principe_egg_id.webp':'assets/patients/principe_egg.webp';return `<img class="patient-portrait special-club-portrait ${mode==='id'?'id-photo-pixel':''}" src="${assetUrl(asset)}" alt="Príncipe Egg" draggable="false">`;}
  if(p?.kind==='chinese'){return `<img class="patient-portrait special-nomeh-portrait" src="${assetUrl('assets/patients/nomeh_busto.webp')}" alt="No-Meh Wei, anciano de barba blanca" draggable="false">`;}
  if(p?.kind==='specialCarlos'){
    const src=assetUrl(mode==='id'?'assets/patients/carlos_id.webp':'assets/patients/carlos_sin_lentes_busto.png');
    return `<img class="patient-portrait ${mode==='id'?'id-photo-pixel':''}" src="${src}" alt="${escapeText(mode==='id'?'Fotografía de Carlos, frontal y sin accesorios':'Carlos Neira Ibacache, polerón negro')}" draggable="false">`;
  }
  if(mode==='id'&&p?.kind==='fakeid'&&p.fakeIdCarnetFile){const key=p.fakeIdCarnetFile;return `<img class="patient-portrait cast600-portrait id-photo-pixel" data-portrait="${key}" src="${assetUrl(`assets/cast600/${key}.webp`)}" alt="Foto frontal de documento" draggable="false" loading="eager">`;}
  const useId=mode==='id'&&p?.kind==='fakeid'?p.fakeIdCatalogId:mode==='id'&&Number.isInteger(p?.idCatalogId)?p.idCatalogId:p?.catalogId;
  if(Number.isInteger(useId)&&useId>=0&&CAST600[useId]){
    const sprite=mode==='id'?'id':useId>=NEW_CAST_START?'stage':p.appearanceStyle==='cabello'?'cabello':p.appearanceStyle==='tiempo'?'tiempo':'stage';
    const variant=sprite==='stage'&&STAGE_PORTRAIT_ALTERNATES.has(useId)?'id':sprite;
    const key=`cast_${String(useId).padStart(3,'0')}_${variant}`;
    const src=assetUrl(`assets/cast600/${key}.webp`);
    return `<img class="patient-portrait cast600-portrait ${mode==='id'?'id-photo-pixel':''}" data-portrait="${key}" src="${src}" alt="${escapeText(mode==='id'?'Foto frontal de documento':`Paciente ${p.name}`)}" draggable="false" loading="eager">`;
  }
  if(Number.isInteger(p?.extraPortraitId) && !(p.kind==='fakeid' && mode==='id')){
    const src=assetUrl(`assets/patients/international_${String(p.extraPortraitId).padStart(2,'0')}.png`);
    return `<img class="patient-portrait international-portrait ${mode==='id'?'id-photo-pixel':''}" src="${src}" alt="${escapeText(mode==='id'?'Fotografía frontal':'Paciente '+p.name)}" draggable="false">`;
  }
 const model=mode==='id'?p.idPortraitModel:p.portraitModel;
 // The same face can have a different haircut, clothing or apparent age years later.
 if(mode==='stage' && p.appearanceStyle && Number.isInteger(model)){
  const base=Math.floor(model/20);
  const key=`look_${String(base).padStart(2,'0')}_${p.appearanceStyle}`;
  const src=assetUrl(`assets/patients/${key}.webp`);
  return `<img class="patient-portrait appearance-variant" data-portrait="${key}" src="${src}" alt="${escapeText('Paciente '+p.name)}" draggable="false" loading="eager">`;
 }
 return portraitImg(model,mode==='id'?'Fotografía frontal del paciente':`Paciente ${p.name}`,mode);
}

function assignPatientModel(p){
 if(!p)return;
 game.characterRegistry=game.characterRegistry||{};
 game.characterCounter=game.characterCounter||{female:0,male:0};
 game.usedVisualModels=game.usedVisualModels||[];
 game.usedIdentityNames=game.usedIdentityNames||[];
 game.usedExtraPortraits=game.usedExtraPortraits||[];
 game.usedCatalogIds=game.usedCatalogIds||[];
 if(!['specialCarlos','chinese','clubNocturno','tuguelExpired','tuguelFake','sicolasMuros','rufus','aluminio','tarotera','abuelo','chemy','cifunando','veniai','gordon'].includes(p.kind)){
  if(!Number.isInteger(p.catalogId)){
   const rec=pickCatalogEntry(p,game.usedCatalogIds);
   if(rec)applyCatalogIdentity(p,rec);
  }
  if(Number.isInteger(p.catalogId)&&!game.usedCatalogIds.includes(p.catalogId))game.usedCatalogIds.push(p.catalogId);
  if(p.name&&!game.usedIdentityNames.includes(p.name))game.usedIdentityNames.push(p.name);
  if(p.name)game.characterRegistry[p.name]=p.portraitModel;
  return;
 }
 if(p.nationalityCode && p.nationalityCode!=='CL' && p.kind!=='specialCarlos' && p.kind!=='clubNocturno' && !p.appearanceStyle && p.kind!=='fakeid' && p.extraPortraitId===undefined){
  const available=(INTERNATIONAL_SPRITES[p.face]||[]).filter(n=>!game.usedExtraPortraits.includes(n));
  if(available.length && Math.random()<0.30){p.extraPortraitId=available[Math.floor(Math.random()*available.length)];game.usedExtraPortraits.push(p.extraPortraitId)}
 }
 if(Number.isInteger(p.extraPortraitId)&&!game.usedExtraPortraits.includes(p.extraPortraitId))game.usedExtraPortraits.push(p.extraPortraitId);
 if(Number.isInteger(p.extraPortraitId)&&!p.birthDate){
  const spriteAges={0:32,1:29,2:34,3:54,4:30,5:39,6:32,7:68,8:29,9:30,10:32,11:62};
  const years=spriteAges[p.extraPortraitId]||34;
  const month=String((p.portraitSeed%12)+1).padStart(2,'0');
  const day=String((p.portraitSeed%27)+1).padStart(2,'0');
  p.birthDate=`${day}/${month}/${2026-years}`;
 }
 if(p.portraitModel===undefined||p.portraitModel===null){
  if(p.kind==='specialCarlos')p.portraitModel=0;
  else if(Object.prototype.hasOwnProperty.call(game.characterRegistry,p.name))p.portraitModel=game.characterRegistry[p.name];
  else{
   const gender=p.face==='male'?'male':'female';
   const bases=gender==='male'?MALE_BASES:FEMALE_BASES;
   const options=[];
   for(const base of bases)for(let v=0;v<20;v++){
    const model=base*20+v;
    if(!game.usedVisualModels.includes(model))options.push(model);
   }
   if(options.length){p.portraitModel=options[Math.floor(Math.random()*options.length)];}
   else {const count=game.characterCounter[gender]++;p.portraitModel=bases[Math.floor(count/20)%bases.length]*20+(count%20);}
  }
 }
 if(p.kind!=='specialCarlos'&&!game.usedVisualModels.includes(p.portraitModel))game.usedVisualModels.push(p.portraitModel);
 if(p.name && !game.usedIdentityNames.includes(p.name))game.usedIdentityNames.push(p.name);
 if(p.name)game.characterRegistry[p.name]=p.portraitModel;
 if(p.idPortraitModel===undefined||p.idPortraitModel===null){
  const same=!(p.kind==='fakeid'||p.idPortraitSeed!==p.portraitSeed);
  const bases=p.face==='male'?MALE_BASES:FEMALE_BASES;
  const base=Math.floor(p.portraitModel/20), i=bases.indexOf(base);
  const otherBase=bases[((i<0?0:i)+3)%bases.length];
  p.idPortraitModel=same?p.portraitModel:otherBase*20+(p.portraitModel%20);
 }
}
// Calendario simulado. Regla de esta campaña: 7 u 8 años de vigencia por cédula.
function parseCalendarDate(value){
 const match=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(value||''));
 if(!match)return null;
 const d=new Date(Date.UTC(Number(match[3]),Number(match[2])-1,Number(match[1])));
 return d.getUTCFullYear()===Number(match[3])&&d.getUTCMonth()===Number(match[2])-1&&d.getUTCDate()===Number(match[1])?d:null;
}
function printableDate(d){return z(d.getUTCDate())+'/'+z(d.getUTCMonth()+1)+'/'+d.getUTCFullYear()}
function shiftYears(d,years){const target=new Date(d.getTime()); const day=target.getUTCDate();target.setUTCDate(1);target.setUTCFullYear(target.getUTCFullYear()+years);const month=target.getUTCMonth();target.setUTCDate(Math.min(day,new Date(Date.UTC(target.getUTCFullYear(),month+1,0)).getUTCDate()));return target}
// Vigencia de la receta (regla del juego): controlados, cheque y retenidos sin libro (antibióticos, corticoides, antifúngicos, antiparasitarios), un mes calendario; el resto, seis meses.
function rxValidityMonths(p){const d=DRUGS[p?.drug];if(!d)return 6;if(d.kind==='CHEQUE'||d.kind==='RETENIDA'||d.book)return 1;if(d.kind==='RETENIDA_COMUN')return 1;return 6}
function addCalendarMonths(date,m){const day=date.getUTCDate();const t=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+m,1));const last=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,0)).getUTCDate();t.setUTCDate(Math.min(day,last));return t}
function rxExpiryDate(p){const i=parseCalendarDate(p?.rxDate);return i?addCalendarMonths(i,rxValidityMonths(p)):null}
function rxIsExpired(p,day=game.day){const e=rxExpiryDate(p),t=parseCalendarDate(dateOf(day));return Boolean(e&&t&&e<t)}
function rxValidityLabel(p){return rxValidityMonths(p)===1?'1 mes':'6 meses'}
function rxExpiredDate(months,extra){const t=parseCalendarDate(dateOf(game.day));return printableDate(advanceDays(addCalendarMonths(t,-months),-extra))}
function advanceDays(d,n){const target=new Date(d.getTime());target.setUTCDate(target.getUTCDate()+n);return target}
// Personajes nuevos: cuanto mayor se ve la persona, más antiguo es su carnet (siempre vigente).
function visualAgeIssueRange(rec){
 if(!rec||rec.id<NEW_CAST_START)return null;
 return rec.age>=65?[1570,2400]:rec.age>=45?[800,1640]:rec.age>=30?[400,1000]:[110,800];
}
function initializeIdentityDocument(p,day=game?.day||1){
 if(!p||['chinese','giftPaper','clubNocturno','tarotera','abuelo','bribe','donVictor','carabineros'].includes(p.kind))return;
 if(!p.documentNumber){
  const seed=(Number(p.portraitSeed)||412501)>>>0;
  const salted=(Math.imul(seed,1664525)+1013904223)>>>0;
  p.documentNumber=String(1000000000+salted);
 }
 if(!p.nationalityCode)p.nationalityCode='CL';
 if(p.registeredBirthDate==null)p.registeredBirthDate=p.birthDate;
 if(p.idDateSystem===2 && p.idIssued && p.idExpires && p.birthDate && p.idSex && p.confirmedIdSex)return;
 const dayNumber=Math.max(1,Number(day)||1);
 const now=parseCalendarDate(dateOf(dayNumber));
 const seed=(Number(p.portraitSeed)||314159)>>>0;
 const validityYears=7+(seed%2);
 let issued=advanceDays(now,-(150+((Math.floor(seed/11)+dayNumber*17)%1950)));
 const visualRange=visualAgeIssueRange(CAST600[p.catalogId]);
 if(visualRange&&!['idFuture','idExpired','idLastDay'].includes(p.kind))issued=advanceDays(now,-(visualRange[0]+((Math.floor(seed/11)+dayNumber*17)%(visualRange[1]-visualRange[0]))));
 if(p.kind==='idFuture')issued=advanceDays(now,1+(seed%240));
 if(p.kind==='idExpired')issued=advanceDays(shiftYears(now,-validityYears),-(1+(seed%120)));
 if(p.kind==='idLastDay')issued=shiftYears(now,-validityYears);
 p.idIssued=printableDate(issued);
 p.idExpires=printableDate(shiftYears(issued,validityYears));
 p.idValidityYears=validityYears;
 if(!p.birthDate){const base=Math.floor((p.portraitModel||0)/20);const age=PATIENT_AGES[base]||30;const bDay=String(seed%28+1).padStart(2,'0');const bMonth=String((Math.floor(seed/31)%12)+1).padStart(2,'0');p.birthDate=`${bDay}/${bMonth}/${2026-age}`;}
 // La discrepancia se genera entre dos CAMPOS registrales del caso. Nunca inferirla por la cara/ropa.
 p.confirmedIdSex=p.confirmedIdSex|| (p.face==='male'?'M':'F');
 p.idSex=p.kind==='idSexMismatch'?(p.confirmedIdSex==='F'?'M':'F'):p.confirmedIdSex;
 if(p.registeredBirthDate==null)p.registeredBirthDate=p.birthDate;
 p.idDateSystem=2;
}
function repairLegacyBirthDate(p,usedCatalogIds){
 if(!p||p.registeredBirthDate)return;
 const rec=CAST600[p.catalogId];
 if(!rec)return;
 if(p.kind==='underage'&&rec.age>YOUNG_PORTRAIT_MAX_AGE){
  const young=pickYoungPortrait(p,usedCatalogIds);
  applyCatalogIdentity(p,young,{preserveName:true});
 }else{
  p.birthDate=catalogBirthDate(p,rec);
 }
}
function invalidBirthDate(p){
 const registered=p.registeredBirthDate;
 return !parseCalendarDate(p.birthDate)||(registered&&p.birthDate!==registered);
}
function isForgedIdentityCase(p){return ['fakeid','tuguelFake','idBirthDateFraud','rufus'].includes(p.kind)||(p.variantImpostor===true&&!p.noDocument)}
function identityFingerprintMatches(p){
 return p.kind!=='fakeid'&&p.kind!=='tuguelFake'&&!(p.variantImpostor===true&&!p.noDocument)&&!String(p.docAuthenticity||'').startsWith('forged')&&!invalidBirthDate(p);
}
function usesForeignPrescriptionId(p){
 return Boolean(p?.nationalityCode&&p.nationalityCode!=='CL'&&p.rxType&&p.rxType!=='NINGUNA');
}
function initializeForeignPrescriptionId(p){
 if(!usesForeignPrescriptionId(p)||typeof p.rxForeignLabel==='boolean'||!p.documentNumber)return;
 const dni=String(p.documentNumber);
 const missingLabel=p.kind==='typo'&&p.portraitSeed%2===0;
 const wrongNumber=p.kind==='different'||(p.kind==='typo'&&!missingLabel);
 p.rxRut=wrongNumber?dni.slice(0,-1)+(dni.endsWith('0')?'1':'0'):dni;
 p.rxForeignLabel=!missingLabel;
 const issue=foreignPrescriptionIssue(p);
 if(issue)p.issue=issue;
}
function foreignPrescriptionIssue(p){
 if(!usesForeignPrescriptionId(p))return '';
 if(p.rxForeignLabel!==true)return 'La receta debe incluir la glosa (EXTRANJERO).';
 if(!p.documentNumber||String(p.rxRut)!==String(p.documentNumber))return 'El número en la receta no coincide con el DNI.';
 return '';
}
function rxPatientName(p){return p.rxPatientName||p.name}
function prescriptionPatientId(p){
 return escapeText(p.rxRut)+(usesForeignPrescriptionId(p)&&p.rxForeignLabel===true?' (EXTRANJERO)':'');
}
function fictionalIdDates(p){
 initializeIdentityDocument(p);
 return {birth:p.birthDate,issued:p.idIssued,expires:p.idExpires};
}
function idDocumentCheck(p,{day=game?.day||1,checkRegistry=true}={}){
 if(p?.kind==='rufus')return {status:'counterfeit',reason:'El carnet de fantasía no corresponde a un documento oficial.'};
 if(p?.kind==='tuguelFake'||p?.docAuthenticity==='forged-license')return {status:'counterfeit',reason:'El formato y el emisor de esta identificación son incompatibles con los documentos auténticos'};
 const dates=fictionalIdDates(p);const issue=parseCalendarDate(dates.issued),expiry=parseCalendarDate(dates.expires),today=parseCalendarDate(dateOf(day));
 const birth=parseCalendarDate(dates.birth);
 if(!birth||birth>today||(checkRegistry&&invalidBirthDate(p)))return {status:'invalid',reason:'Fecha de nacimiento incoherente con el registro de identidad'};
 if(!issue||!expiry||birth>issue)return {status:'invalid',reason:'Fechas imposibles en el documento'};
 if(issue>today)return {status:'future',reason:`Emisión futura: ${dates.issued} es posterior al ${dateOf(day)}`};
 if(expiry<today)return {status:'expired',reason:`Documento vencido el ${dates.expires}`};
 if(expiry<=issue)return {status:'invalid',reason:'Vigencia incoherente'};
 return {status:'valid',reason:expiry.getTime()===today.getTime()?'Vence hoy: documento todavía vigente':'Documento vigente'};
}
function sexFieldMismatch(p){return Boolean(p && p.confirmedIdSex && p.idSex && p.confirmedIdSex!==p.idSex)}

// Efectos sonoros sintéticos muy breves, activados voluntariamente.
let audioContext=null;
function ensureAudio(){
 if(typeof window==='undefined')return null;
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC)return null;
 try{if(!audioContext)audioContext=new AC();if(audioContext.state==='suspended')audioContext.resume();return audioContext}
 catch(_){return null}
}
// Música de fondo: pista propia del juego (assets/audio/musica.mp3), en bucle.
let musicEl=null;
const MUSIC_VOLUME=.4;
// Volumen de música y efectos (0-100), guardado aparte de la partida.
function audioPrefs(){const m=meta();if(!m.audio||typeof m.audio!=='object')m.audio={};for(const k of ['music','sfx']){const v=Number(m.audio[k]);m.audio[k]=Number.isFinite(v)?Math.min(100,Math.max(0,Math.round(v))):AUDIO_DEFAULT}return m.audio}
const AUDIO_DEFAULT=70; // 70 % equivale al volumen original; hasta 100 % se puede subir.
function audioLevel(kind){return audioPrefs()[kind]/AUDIO_DEFAULT}
// iOS ignora HTMLMediaElement.volume: en ese caso la música pasa por un GainNode.
let musicGain=null,musicVolumeNative=null;
function mediaVolumeWorks(){
 if(musicVolumeNative!==null)return musicVolumeNative;
 try{const t=new Audio();t.volume=.5;musicVolumeNative=Math.abs(t.volume-.5)<.01}catch(_){musicVolumeNative=true}
 return musicVolumeNative;
}
function applyMusicVolume(){
 if(!musicEl)return;
 const v=Math.min(1,MUSIC_VOLUME*audioLevel('music'));
 if(mediaVolumeWorks()){musicEl.volume=v;return}
 const moved=audioPrefs().music!==AUDIO_DEFAULT;
 const ctx=moved?ensureAudio():null;
 if(ctx&&ctx.state==='running'&&!musicGain){try{musicGain=ctx.createGain();ctx.createMediaElementSource(musicEl).connect(musicGain);musicGain.connect(ctx.destination)}catch(_){musicGain=null}}
 if(musicGain)musicGain.gain.value=v;else musicEl.volume=v;
}
function setAudioLevel(kind,value){
 if(!['music','sfx'].includes(kind))return;
 const a=audioPrefs();a[kind]=Math.min(100,Math.max(0,Math.round(Number(value)||0)));metaSave();
 if(kind==='music')applyMusicVolume();
}
function musicError(msg){try{toast(msg)}catch(_){}}
// Safari exige que el servidor soporte Range para audio; cargar la pista entera en memoria evita ese requisito.
let musicBlobTried=false;
function loadMusicBlob(){
 if(musicBlobTried||typeof fetch!=='function'||!/^https?:/.test(location.protocol)||!musicEl)return Promise.resolve(false);
 musicBlobTried=true;
 return fetch(assetUrl('assets/audio/musica.mp3')).then(r=>r.ok?r.blob():Promise.reject(new Error('HTTP '+r.status))).then(blob=>{
  if(!musicEl)return false;
  musicEl.src=URL.createObjectURL(new Blob([blob],{type:'audio/mpeg'}));musicEl.load();
  return true;
 }).catch(()=>false);
}
function musicElement(){
 if(typeof Audio==='undefined')return null;
 if(!musicEl){
  musicEl=new Audio(assetUrl('assets/audio/musica.mp3'));musicEl.loop=true;musicEl.preload='auto';applyMusicVolume();
  musicEl.addEventListener('error',()=>{
   const c=musicEl.error?musicEl.error.code:0;
   if(!musicBlobTried){loadMusicBlob().then(ok=>{if(ok&&ui.musicEnabled)playMusic();else if(!ok&&ui.musicEnabled){ui.musicEnabled=false;musicError('No se pudo cargar la música (código '+c+').');try{render()}catch(_){}}});return}
   if(ui.musicEnabled){ui.musicEnabled=false;musicError('No se pudo cargar la música (código '+c+').');try{render()}catch(_){}}
  });
 }
 return musicEl;
}
function synthTone(midi,at,duration=.18,level=.018,type='triangle'){
 const ctx=audioContext;if(!ctx)return;
 level*=audioLevel('sfx');if(level<=0)return;
 const hz=440*Math.pow(2,(midi-69)/12);
 const osc=ctx.createOscillator(),amp=ctx.createGain(),lp=ctx.createBiquadFilter();
 osc.type=type;osc.frequency.setValueAtTime(hz,at);
 lp.type='lowpass';lp.frequency.setValueAtTime(type==='sawtooth'?1100:2700,at);
 amp.gain.setValueAtTime(.0001,at);
 amp.gain.exponentialRampToValueAtTime(Math.max(.0002,level),at+.015);
 amp.gain.exponentialRampToValueAtTime(.0001,at+duration);
 osc.connect(lp);lp.connect(amp);amp.connect(ctx.destination);
 osc.start(at);osc.stop(at+duration+.035);
}
function stopMusic(){const m=musicEl;if(m&&!m.paused)m.pause()}
function playMusic(){
 const m=musicElement();if(!m)return false;
 applyMusicVolume();
 try{
  const r=m.play();
  if(r&&r.catch)r.catch(err=>{
   // Safari/iOS rechazan play() si no viene de un toque directo; no dejar el botón en «ACTIVADO» sin sonido.
   if(err&&err.name!=='NotAllowedError'&&!musicBlobTried){loadMusicBlob().then(ok=>{if(ok&&ui.musicEnabled)playMusic()});return}
   if(ui.musicEnabled&&m.paused){
    ui.musicEnabled=false;
    try{toast(err&&err.name==='NotAllowedError'?'El navegador bloqueó la música. Toca ACTIVADO de nuevo.':'No se pudo reproducir la música ('+(err&&err.name||'error')+').')}catch(_){}
    try{render()}catch(_){}
   }
  });
 }catch(_){return false}
 return true;
}
function setMusicEnabled(on){
 ui.musicEnabled=Boolean(on);stopMusic();
 if(ui.musicEnabled){if(!playMusic()){ui.musicEnabled=false}}
}
function soundEffect(kind='tap'){
 if(!ui?.soundEnabled)return;
 const ctx=ensureAudio();if(!ctx)return;
 try{
  const tones={
   tap:[[72,.045,.013,'square']],paper:[[58,.085,.027,'triangle']],box:[[43,.16,.045,'triangle'],[31,.20,.015,'sawtooth']],
   cash:[[77,.09,.022,'sine'],[81,.12,.022,'sine']],alert:[[47,.18,.038,'sawtooth'],[42,.22,.018,'triangle']],
   good:[[76,.075,.020,'triangle'],[83,.14,.022,'triangle']],page:[[60,.07,.022,'triangle']],
   bell:[[84,.12,.019,'sine'],[91,.19,.016,'sine']], stamp:[[50,.09,.037,'triangle']],
   footsteps:[[48,.05,.009,'triangle'],[43,.08,.013,'triangle']],finger:[[85,.05,.012,'sine'],[88,.10,.012,'sine']],
   hospital:[[59,.24,.011,'sine'],[62,.20,.011,'sine']],reject:[[53,.13,.02,'sawtooth']],
  };
  for(const [index,[midi,duration,vol,type]] of (tones[kind]||tones.tap).entries())
   synthTone(midi,ctx.currentTime+index*.055,duration,vol,type);
 }catch(_){/* El audio nunca debe interrumpir la partida */}
}
function addNotice(key,title,body,type='alerta'){
 if(!game)return;
 game.notifications=game.notifications||[];
 if(game.notifications.some(n=>n.key===key))return;
 game.notifications.unshift({key,day:game.day,title,body,type,seen:false});
 if(game.notifications.length>90)game.notifications.length=90;
}
let game=null;let ui={inspectionConsent:null,fingerprintPhase:'ready',fingerprintSubject:null,notifyOutcome:null,modal:null,help:false,manual:'INICIO',selectedDrug:'clonazepam2',inspectZoom:100,modalValue:'',reportType:'',reportCount:0,notificationFilter:'Todos',sisQuery:'',arrivalKey:null,openingBox:false,soundEnabled:false,musicEnabled:false};
function newState(){let stock={},bookStock={},folios={};for(const [key,d] of Object.entries(DRUGS)){stock[key]=d.stock;bookStock[key]=d.stock;folios[key]=0}return {version:53,safe:0,hasSafe:false,repairs:{phone:false,pc:false,fridge:false,leak:false,shutter:false},billsNext:null,surprise:null,lastSurpriseDay:0,dayPurchases:0,dayInterest:0,dayBills:[],pendingBill:null,insAlarm:0,insPolicy:0,robberyPlan:null,robbery:null,lastRobberyDay:0,robberyCount:0,dayInsFee:0,sisIntroSeen:false,carlitosArc:{},bookReturnScene:null,correctedPrescriptionQueue:[],donVictorVisitDay:null,schoolClothChoice:null,returnedElectronicPrescriptions:[],destroyedElectronicFolios:[],specialEvents:{nomehWeiSeen:false,clubNocturnoSeen:false,tuguelDay1Seen:false,tuguelReturnPending:false,tuguelReturnSeen:false,tuguelArrested:false,tuguelPatient:null},successfulAttentions:0,priorRxUses:[],usedExtraPortraits:[],crisesSinceAdmission:0,hospital:{active:false,starts:0,days:0},dayHospitalCost:0,dayStory:"",dayStoryKind:"",moodQf:75,moodCarlitos:82,carlitosHealth:'estable',dayTreatmentCost:3000,currentHealthEvent:'estable',moodNotes:[],reviewedMoves:{},notifications:[],pendingGift:null,usedIdentityNames:[],usedVisualModels:[],usedCatalogIds:[],chequeWarnings:{},pendingChequeRevisit:null,gameOverReason:null,sisChecks:{},fakeDoctorFindings:0,idWarnings:0,retainedArchive:[],policeReports:[],authorityReports:[],gifts:[],couponPct:0,couponUsedOnDay:null,day:1,scene:'briefing',patients:[],patientIndex:0,patientResult:null,patientVerified:false,idRequested:false,qrChecked:false,stock,bookStock,folios,ledger:[],dispatches:[],simpleDispenses:[],receipts:[],receiptsNormal:[],hidden:{},quarantine:{},inventoryGap:{},delivery:null,deliveryDone:false,boxOpened:false,inspectedPacks:[],pendingCorrections:[],inspectionDone:false,inspectionIssue:null,inspectionResolutionLocked:false,inspections:[],infractions:0,finesToday:0,errors:[],cash:25000,debt:0,earnedIllegal:0,illegalToday:0,illegalCount:0,undercover:false,dayIncome:0,dayBonus:0,dayExpenses:0,dayPay:false,daySummary:null,healthCrises:0,familyTrust:75,characterRegistry:{},characterCounter:{female:0,male:0},history:[],gameOver:false}};
let memorySave=null;function save(){if(!game||game.mfTutorial||TACA_PREVIEW)return;const snapshot=JSON.stringify(game);memorySave=snapshot;try{localStorage.setItem(SAVE_KEY,snapshot)}catch(e){/* session in-memory fallback */}}
function load(){if(TACA_PREVIEW)return null;try{let raw=null;try{raw=localStorage.getItem(SAVE_KEY)}catch(e){}const d=JSON.parse(raw||memorySave||'null');
 if(d&&[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53].includes(d.version)&&d.stock&&d.ledger){
  for(const [k,drug] of Object.entries(DRUGS)){if(!(k in d.stock))d.stock[k]=drug.stock;if(!(k in d.bookStock))d.bookStock[k]=drug.stock;if(!(k in d.folios))d.folios[k]=0}
  // Una partida anterior puede actualizar la fila si la atención de Tuguel sigue pendiente.
  if(d.version<23&&d.day===1&&d.patientIndex===0&&d.patients?.[0]?.kind==='tuguelExpired'&&
     d.patients.length>TUGUEL_FIRST_VISIT_INDEX&&!d.patients[0].done&&!d.patientResult){
   const tuguel=d.patients.shift();
   d.patients.splice(TUGUEL_FIRST_VISIT_INDEX,0,tuguel);
   d.patientVerified=false;d.idRequested=false;d.qrChecked=false;
   if(d.scene==='inspect')d.scene='counter';
  }
  if(d.donVictorVisitDay==null)d.donVictorVisitDay=null;
  if(d.schoolClothChoice==null)d.schoolClothChoice=null;
  if(d.version<27&&d.day>=SIS_UNLOCK_DAY){
   if(d.notifications==null)d.notifications=[];
   const notice=d.notifications.find(n=>n.key===SIS_UNLOCK_NOTICE.key);
   if(notice)Object.assign(notice,{day:SIS_UNLOCK_DAY,body:SIS_UNLOCK_NOTICE.body});
   else d.notifications.unshift({...SIS_UNLOCK_NOTICE});
   if(d.day===SIS_UNLOCK_DAY&&d.scene==='briefing'&&d.patientIndex===0&&!d.patientResult){
    const index=d.patients?.findIndex(p=>p.kind==='sicolasMuros');
    if(index>0)d.patients.unshift(d.patients.splice(index,1)[0]);
   }
  }
  if(d.correctedPrescriptionQueue==null)d.correctedPrescriptionQueue=[];
  if(!Array.isArray(d.minorGuardianQueue))d.minorGuardianQueue=[];
  if(typeof d.sisIntroSeen!=='boolean')d.sisIntroSeen=d.day>=3;
  if(!d.introsSeen||typeof d.introsSeen!=='object'){d.introsSeen={};if(!d.tutorial)for(const [k,it] of Object.entries(INTROS))if(d.day>it.day)d.introsSeen[k]=true}
  d.safe=d.safe||0;d.hasSafe=Boolean(d.hasSafe);d.repairs=Object.assign({phone:false,pc:false,fridge:false,leak:false,shutter:false},d.repairs||{});d.billsNext=d.billsNext||null;d.surprise=d.surprise||null;d.lastSurpriseDay=d.lastSurpriseDay||0;d.dayPurchases=d.dayPurchases||0;d.dayInterest=d.dayInterest||0;d.dayBills=Array.isArray(d.dayBills)?d.dayBills:[];d.pendingBill=d.pendingBill??null;
  d.insAlarm=d.insAlarm||0;d.insPolicy=d.insPolicy||0;d.robberyPlan=d.robberyPlan||null;d.robbery=d.robbery||null;d.lastRobberyDay=d.lastRobberyDay||0;d.robberyCount=d.robberyCount||0;d.dayInsFee=d.dayInsFee||0;
  const legacyVersion=d.version;
  d.version=53;d.carlitosArc=d.carlitosArc||{};
  d.errors=d.errors||[];
  assignLegacyErrorIds(d);
  if(d.inspectionIssue&&!d.inspectionDone&&legacyVersion<44){
   d.inspectionIssue=getInspectionIssue(d);
   d.inspectionResolutionLocked=false;
  }
  if(d.scene==='book')d.bookReturnScene=bookDestination(d);
  else if(legacyVersion<44&&d.scene==='close'&&!d.deliveryDone&&d.patientIndex>=d.patients.length)d.scene='receive';
  d.crisesSinceAdmission=d.crisesSinceAdmission||0;
d.returnedElectronicPrescriptions=d.returnedElectronicPrescriptions||[];d.destroyedElectronicFolios=d.destroyedElectronicFolios||[];d.specialEvents=d.specialEvents||{nomehWeiSeen:false,clubNocturnoSeen:false};d.specialEvents.tuguelDay1Seen=Boolean(d.specialEvents.tuguelDay1Seen||(d.patients||[]).some(x=>x.kind==='tuguelExpired'));d.specialEvents.tuguelReturnPending=Boolean(d.specialEvents.tuguelReturnPending);d.specialEvents.tuguelReturnSeen=Boolean(d.specialEvents.tuguelReturnSeen||(d.patients||[]).some(x=>x.kind==='tuguelFake'));d.specialEvents.tuguelArrested=Boolean(d.specialEvents.tuguelArrested);d.specialEvents.nomehWeiSeen=Boolean(d.specialEvents.nomehWeiSeen || (d.patients||[]).some(x=>x.kind==='chinese'||x.name==='No-Meh Wei'));d.specialEvents.clubNocturnoSeen=Boolean(d.specialEvents.clubNocturnoSeen || (d.patients||[]).some(x=>x.kind==='clubNocturno'));d.successfulAttentions=Number(d.successfulAttentions)||0;d.priorRxUses=d.priorRxUses||[];d.chequeWarnings=d.chequeWarnings||{};d.pendingChequeRevisit=d.pendingChequeRevisit||null;d.gameOverReason=d.gameOverReason||null;d.usedExtraPortraits=d.usedExtraPortraits||[];d.cleanStreak=Number.isFinite(d.cleanStreak)?d.cleanStreak:0;d.hospital=d.hospital||{active:false,starts:0,days:0,errors:0};d.dayHospitalCost=d.dayHospitalCost||0;d.dayStory=d.dayStory||'';d.dayStoryKind=d.dayStoryKind||'';d.moodQf=Number.isFinite(d.moodQf)?d.moodQf:75;d.moodCarlitos=Number.isFinite(d.moodCarlitos)?d.moodCarlitos:82;d.carlitosHealth=d.carlitosHealth||'estable';d.dayBonus=Number(d.dayBonus)||0;d.dayTreatmentCost=d.dayTreatmentCost??3000;d.currentHealthEvent=d.currentHealthEvent||'estable';d.moodNotes=d.moodNotes||[];d.reviewedMoves=d.reviewedMoves||{};d.pendingGift=d.pendingGift||null;d.usedIdentityNames=d.usedIdentityNames||[];d.usedVisualModels=d.usedVisualModels||[];d.usedCatalogIds=d.usedCatalogIds||[];d.simpleDispenses=d.simpleDispenses||[];d.receiptsNormal=d.receiptsNormal||[];
  for(const g of (d.gifts||[])){if(isSweet(g)&&g.effect==='sin uso')g.effect='sweet';if(!('used' in g))g.used=false}if(d.pendingGift?.item==='Chocolate artesanal'&&d.pendingGift.effect==='sin uso')d.pendingGift.effect='sweet';
  d.notifications=d.notifications||[];d.sisChecks=d.sisChecks||{};d.inspectionResolutionLocked=Boolean(d.inspectionResolutionLocked);d.fakeDoctorFindings=d.fakeDoctorFindings||0;d.idWarnings=d.idWarnings||0;d.retainedArchive=d.retainedArchive||[];d.policeReports=d.policeReports||[];d.authorityReports=d.authorityReports||[];d.gifts=d.gifts||[];d.couponPct=d.couponPct||0;d.couponUsedOnDay=d.couponUsedOnDay||null;
  // Reparamos actos duplicados por el bug de confirmación repetida de las versiones anteriores.
  if(Array.isArray(d.inspections)){
   const unique=new Map();
   for(const act of d.inspections){const key=String(act.day);if(!unique.has(key))unique.set(key,act)}
   d.inspections=[...unique.values()];
   const sanctionable=d.inspections.filter(act=>act.issue && !/sin diferencias identificadas|sin observaciones/i.test(act.issue));
   const firstFake=sanctionable.findIndex(act=>/prescriptor inexistente en Registro SIS/i.test(act.issue));
   const estimate=sanctionable.length-(firstFake>=0?1:0);
   d.infractions=Math.min(Math.max(0,Number(d.infractions)||0),Math.max(0,estimate));
   if(d.inspectionDone&&d.scene==='inspector'&&d.inspectionOutcome){
    const current=d.inspections.find(act=>act.day===d.day);
    if(current){d.inspectionOutcome.fine=current.fine;d.finesToday=current.fine;}
   }
  }
  d.characterRegistry=d.characterRegistry||{};d.characterCounter=d.characterCounter||{female:0,male:0};
  for(const [i,p] of (d.patients||[]).entries()){
   if(p.kind==='donVictor'||p.kind==='carabineros')continue;
   if(p.kind==='double')p.rxType='ELECTRÓNICA';
   if(p.kind==='electronicRepeat')p.rxType='ELECTRÓNICA';
   p.nationalityCode=p.nationalityCode||'CL';
   if(Number.isInteger(p.extraPortraitId)&&!d.usedExtraPortraits.includes(p.extraPortraitId))d.usedExtraPortraits.push(p.extraPortraitId);
   p.portraitSeed=p.portraitSeed??(31019+i*104729+d.day*997);
   p.idPortraitSeed=p.idPortraitSeed??p.portraitSeed;
   p.prescriberRegistered=p.prescriberRegistered??(p.kind!=='fakeDoctor');
   p.prescriberRut=p.prescriberRut||rutFmt(30000000+(p.portraitSeed%8000000));
   p.idUndercover=p.idUndercover??false;
   // Existing saved characters migrate to illustrated portraits without changing their identity.
   const basePool=p.face==='male'?MALE_BASES:FEMALE_BASES;
   if(p.portraitModel===undefined){const seed=(p.portraitSeed>>>0)||i+1;const slot=seed%160;p.portraitModel=basePool[Math.floor(slot/20)]*20+(slot%20)}
   if(p.idPortraitModel===undefined){const bad=p.kind==='fakeid'||p.idPortraitSeed!==p.portraitSeed;const base=basePool.indexOf(Math.floor(p.portraitModel/20));p.idPortraitModel=bad?basePool[(base+3+basePool.length)%basePool.length]*20+(p.portraitModel%20):p.portraitModel}
   if(!['specialCarlos','chinese','clubNocturno','tuguelExpired','tuguelFake','sicolasMuros','rufus','aluminio','tarotera','abuelo','chemy','cifunando','veniai','gordon'].includes(p.kind)){
    // Guardados antiguos: si el personaje del catálogo ya no existe, se reasigna uno equivalente (mismo sexo y nacionalidad) sin cambiar el nombre.
    if(Number.isInteger(p.catalogId)&&p.catalogId>=NEW_CAST_START&&!CAST600[p.catalogId]){delete p.catalogId;delete p.idCatalogId;delete p.variantImpostor}
    if(Number.isInteger(p.idCatalogId)&&!CAST600[p.idCatalogId]){delete p.idCatalogId;delete p.variantImpostor}
    if(!Number.isInteger(p.catalogId)){
      const rec=pickCatalogEntry(p,d.usedCatalogIds);
      if(rec)applyCatalogIdentity(p,rec,{preserveName:true});
    }
    if(Array.isArray(d.usedCatalogIds))d.usedCatalogIds=d.usedCatalogIds.filter(id=>!Number.isInteger(id)||id<NEW_CAST_START||CAST600[id]);
    repairLegacyBirthDate(p,d.usedCatalogIds);
    if(Number.isInteger(p.catalogId)&&!d.usedCatalogIds.includes(p.catalogId))d.usedCatalogIds.push(p.catalogId);
   }
   initializeIdentityDocument(p,d.day);
   initializeForeignPrescriptionId(p);
   if(!p.done&&p.rxType==='ELECTRÓNICA'&&p.qrValidation==='invalid')flagElectronicPrescriptionFraud(p,'El código electrónico no pudo ser validado.');
   if(!p.done&&p.rxType==='ELECTRÓNICA'&&p.qrValidation==='valid'){
    const issue=electronicPrescriptionIntegrityIssue(p,d.day);
    if(issue){
     flagElectronicPrescriptionFraud(p,issue);
     if(i===d.patientIndex)d.qrChecked=false;
    }
   }
   if(legacyVersion<44&&!p.done&&!['bribe','electronicRepeat','correctedCheque','wrongtypeRepeat','correctedPrescription'].includes(p.kind)){
    p.quote=patientDialogue(p);
   }
   if(p.identityScan==='match'&&!identityFingerprintMatches(p))p.identityScan='mismatch';
   d.characterRegistry[p.name]=p.portraitModel;
   if(p.name&&!d.usedIdentityNames.includes(p.name))d.usedIdentityNames.push(p.name);
   if(p.kind!=='specialCarlos'&&!d.usedVisualModels.includes(p.portraitModel))d.usedVisualModels.push(p.portraitModel);
  }
  const queuedPatients=d.returnedElectronicPrescriptions.map(entry=>entry.patient);
  if(d.pendingChequeRevisit?.patient)queuedPatients.push(d.pendingChequeRevisit.patient);
  if(d.patientResult?.p)queuedPatients.push(d.patientResult.p);
  for(const p of queuedPatients){
   repairLegacyBirthDate(p,d.usedCatalogIds);
   initializeIdentityDocument(p,d.day);
   initializeForeignPrescriptionId(p);
  }
  for(const [name,model] of Object.entries(d.characterRegistry)){
   if(name&&!d.usedIdentityNames.includes(name))d.usedIdentityNames.push(name);
   if(!d.usedVisualModels.includes(model))d.usedVisualModels.push(model);
  }
  if(d.day>=3&&!d.notifications.some(n=>n.key==='stolen-3472'))d.notifications.unshift({key:'stolen-3472',day:3,title:'ALERTA · TALONARIO ROBADO',body:STOLEN_FOLIO_ALERT,type:'alerta',seen:false});
  return d;
 }}catch(e){}return null}
function record(message){game.history.unshift({date:dateOf(game.day),message});if(game.history.length>36)game.history.length=36}
let toastTimer=null;function toast(message){toastEl.textContent=message;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2300)}
function shownRxType(p){return p.rxType==='CHEQUE'?'RECETA FÍSICA CHEQUE':p.rxType==='RETENIDA'?'RECETA FÍSICA BLANCA · RETENIDA':p.rxType==='ELECTRÓNICA'?'RECETA ELECTRÓNICA'+(DRUGS[p.drug]?.kind==='CHEQUE'?' · CHEQUE':DRUGS[p.drug]?.kind==='RETENIDA'?' · CONTROLADO':''):'RECETA FÍSICA BLANCA'}
function documentWearClass(p,scope='rx'){
 const seed=((Number(p?.portraitSeed)||37)*31 + (scope==='id'?17:9) + (scope==='paper'?5:0) + ((p?.folio||'').length*13))>>>0;
 const wear=['doc-clean','doc-creased','doc-stained','doc-folded'];
 return wear[seed%wear.length];
}
const JORGE_P=0.05,JORGE_FAKE_P=0.05,JORGE_FROM_DAY=13,JORGE_FAKE_LINE='Cagaste culiao, era receta falsa jaja';
function makeJorge(n,tmTitle,fake){
 const p=makePatient(fake?'fakeDoctor':'correct',n,tmTitle);
 Object.assign(p,{jorge:true,jorgeFake:Boolean(fake),name:'Jorge Cienfuegos Silva',firstNames:'Jorge',surnames:'Cienfuegos Silva',face:'male',nationalityCode:'CL',idSex:'M',confirmedIdSex:'M',
  quote:fake?'Buenas tardes. Vengo por este medicamento, el doctor me lo recetó la semana pasada.':'Buenas tardes. Vengo por mi medicamento, aquí está la receta.'});
 if(p.nationality!==undefined)p.nationality='CHILENA';
 return p;
}
function makePatient(kind,n=0,tmTitle='Médico Cirujano'){let config={
 carvedilol:['Daniela Rojas','carvedilol_25_mg_comprimidos','SIMPLE','Receta válida.','Necesito mi carvedilol 25 mg.','female'],
 correct:['Claudia Aravena','losartan','SIMPLE','Todo en regla.','Necesito retirar mi medicamento para la presión.','female'],
 controlled:['Valentina Núñez','clonazepam2','RETENIDA','Receta válida de control.','Traigo mi receta retenida.','female'],
 missingid:['Martina Soto','clonazepam2','RETENIDA','No entregó cédula.','Químico, aquí está la receta. ¿Me puede atender?','female'],
 typo:['Rodrigo Méndez','metformin','ELECTRÓNICA','RUT con un dígito errado.','El médico quizás escribió mal un dígito.','male'],
 different:['Alonso Cárdenas','amoxicillin','RETENIDA','RUT completamente diferente.','Esta receta es mía, se lo aseguro.','male'],
 prescriberTypo:['Valeria Muñoz','losartan','SIMPLE','RUT del prescriptor mal escrito.','Vengo a retirar el medicamento que me recetaron.','female'],
 expired:['Isabel Rojas','losartan','SIMPLE','Fecha de emisión antigua.','La encontré guardada y quería usarla.','female'],
 wrongtype:['Ignacio Ferrada','methylphenidate','SIMPLE','Tipo de receta insuficiente.','Siempre me lo venden con cualquier receta.','male'],
 stolen:['Javiera Alarcón','clonazepam2','RETENIDA','Folio denunciado como robado.','Vengo por mi clonazepam. ¿Por qué revisa tanto?','female'],
 electronic:['Elena Prieto','losartan','ELECTRÓNICA','Receta electrónica por validar.','La receta me llegó al teléfono.','female'],
 check:['Patricio Véliz','methylphenidate','CHEQUE','Receta cheque sin irregularidades.','Aquí está la receta cheque, químico.','male'],
 double:['Gabriel Sepúlveda','clotiazepam10','ELECTRÓNICA','Receta electrónica con un código previamente despachado.','Traigo mi receta electrónica; aquí está el código.','male'],
 retainedCommon:['Lorena Quezada','fluconazol_150','RETENIDA','Receta retenida sin libro especial.','Me dejaron este tratamiento; aquí está la receta.','female'],
 sicolasMuros:['Sicolás Muros','ketazolam30','RETENIDA','Prescriptor inexistente en el registro SIS.','Buenas. Me dieron esta receta en Clínica Kerito. Aquí está mi carnet.','male'],
 prescriberMismatch:['Valeria Muñoz','losartan','SIMPLE','El RUT de la receta corresponde a otro prescriptor.','Buenas tardes. Vengo a retirar el medicamento de esta receta.','female'],
 fakeDoctor:['Esteban Pino','losartan','SIMPLE','El prescriptor no figura en SIS.','Me dio esta receta el doctor Araya. ¿Tiene el medicamento?','male'],
 fakeid:['María Contreras','clonazepam05','RETENIDA','Fotografía discordante en cédula.','Aquí está mi receta y mi carnet, químico.','female'],
 lookHair:['Natalia Orellana','clonazepam2','RETENIDA','Fotografía antigua, cambio de cabello.','En mi carnet salgo con otro pelo. ¿Me cree si pongo la huella?','female'],
 lookClothes:['Felipe Contreras','losartan','SIMPLE','Fotografía antigua, cambio de ropa.','Esa foto es de cuando tenía otra chaqueta. Yo sí soy, mire.','male'],
 lookAge:['Rosario Aguilera','metformin','SIMPLE','Apariencia distinta por el paso del tiempo.','La foto es viejísima; ahora tengo otras canas y algunas historias que contar.','female'],
 idExpired:['Fernanda Lira','losartan','SIMPLE','Cédula vencida.','Creo que mi carnet todavía estaba bueno... ¿Puede revisarlo?','female'],
 idBirthDateFraud:['Camila Soto','clonazepam05','RETENIDA','Fecha de nacimiento adulterada en la cédula.','Buenas tardes. Aquí tiene mi receta y mi carnet.','female'],
 idFuture:['Matías Saavedra','clotiazepam10','RETENIDA','Cédula con fecha de emisión futura.','Lo renové hace poco. ¿Por qué mira tanto la fecha?','male'],
 idLastDay:['Claudia Millán','losartan','SIMPLE','Cédula vence hoy.','Hoy vence mi cédula, ¿alcanzamos justo?','female'],
 idSexMismatch:['Ariel Fuentes','clotiazepam10','RETENIDA','Datos registrales inconsistentes.','Me entregaron la ficha y el carnet. ¿Hay algo que deba aclarar?','male'],
 podiatristRx:['Marcela Inostroza','amoxicillin','SIMPLE','Antibiótico indicado por una podóloga.','Me hicieron una curación en el pie y me dieron esta receta para retirar amoxicilina.','female'],
 tmFraud:['Daniela Vergara','losartan','SIMPLE','Prescripción con calidad profesional falsa.','Me la firmó una persona que dijo ser médico. Ahí aparece el timbre, ¿o no?','female'],
 underage:['Joaquín Ríos','clotiazepam10','RETENIDA','Paciente menor de edad con receta controlada.','La receta está a mi nombre. Tengo 17, ¿me la puede dar igual?','male'],
 chinese:['Li Wei','losartan','SIMPLE','No trae documentos útiles.','你好... 这个... 谢谢。','male'],
 specialCarlos:['Carlos Neira Ibacache','clotiazepam10','RETENIDA','Caso especial poco frecuente.','Hola, vengo por mi receta de clotiazepam 10 mg.','male'],
 giftPaper:['Cliente Anónimo','losartan','SIMPLE','No solicita nada útil.','Le dejo esto, químico. No me sirve a mí.','female'],
 clubNocturno:['Príncipe Egg','losartan','SIMPLE','Entrega una tarjeta, no una receta.','Yo era de noruega papito, fama maxima, anda a pasarlo bien','male'],
 tuguelExpired:['Tuguel Pagaba','clonazepam2','RETENIDA','Documento de identidad vencido.','¡Qué pasa, papito! Vengo con mi receta, todo bacán.','male'],
 rufus:['Rufus','clonazepam2','RETENIDA','Carnet de fantasía presentado como auténtico.','ñau','male'],
 abuelo:['Eliseo Quintrel','losartan','SIMPLE','Visita sin receta.','Se le nota cansado, joven. Tome un dulce, que con algo rico se arregla el día.','male'],
 tarotera:['Clarisa Antilef','losartan','SIMPLE','Visita sin receta.','Tome, pa que sepa que hacer','female'],
 cifunando:['Cifunando Feruentes Crack','clonazepam2','RETENIDA','Receta válida de Clonazepam 2 mg; documentos en regla.','Buenas tardes, ¿cómo está? Vengo por mi clonazepam de 2 mg. Aquí tiene la receta y mi carnet.','male'],
 gordon:['Gordon Degadillo Barriga','fentermina1875','CHEQUE','Receta cheque válida de la Dra. Alice Grooming; la consulta la confirma siempre. La huella coincide con el carnet.','Buenas tardes. Vengo por mi fentermina. Aquí está la receta de la doctora Grooming y mi carnet.','male'],
 veniai:['Veniai Rugoso','ozempic2','SIMPLE','Receta válida de semaglutida 2 mg/1,5 mL; DNI español en regla.','Buenas tardes, ¿qué tal? Vengo a por mi semaglutida de 2 mg/1,5 mL. Aquí tiene la receta y mi DNI, ¿vale?','male'],
 chemy:['Chemy Araucanía','fenbendazol25','SIMPLE','Receta válida de Fenbendazol 25 %.','Muuu... digo, buenas tardes. Vengo por mi fenbendazol al 25 %, aquí está la receta.','female'],
 aluminio:['Hernán Zúñiga','quetiapina50','SIMPLE','Paciente no porta documento de identidad.','estos weones quieren puro controlarnos','male'],
 tuguelFake:['Tuguel Pagaba','clonazepam2','RETENIDA','Documento de identificación falsificado.','¡Volví, papito! Ahora sí que está impecable el carnet.','male']
 }[kind]||[];
 let r=randomRut(),rr=r,rxDate=dateOf(game.day),rxType=config[2],folio=kind==='stolen'?'003472':String(4100+game.day*13+n*7).padStart(6,'0');
 if(kind==='typo')rr=typoRut(r);if(kind==='different')rr=rutFmt(randomRut());if(kind==='expired')rxDate='20/09/2026';
 let drugId=config[1];if(game.day>=2&&['correct','typo','different','expired','electronic'].includes(kind)){const pool=SIMPLE_IDS.filter(id=>DRUGS[id].kind==='SIMPLE');drugId=pool[Math.floor(Math.random()*pool.length)];const evp=dayEventPool();if(evp&&kind!=='expired'&&Math.random()<0.7)drugId=evp[Math.floor(Math.random()*evp.length)];}
 if(['retainedCommon'].includes(kind)){let pool=Object.keys(DRUGS).filter(k=>DRUGS[k].kind==='RETENIDA_COMUN');drugId=pool[Math.floor(Math.random()*pool.length)];}
 if(kind==='expired'){
  // La receta vencida depende del tipo: controlado, cheque y antibiótico (1 mes) o simple (6 meses); a veces llega electrónica.
  const roll=Math.random(),pick=ids=>ids[Math.floor(Math.random()*ids.length)];
  const abx=Object.keys(DRUGS).filter(k=>DRUGS[k].kind==='RETENIDA_COMUN');
  const ctl=Object.keys(DRUGS).filter(k=>DRUGS[k].kind==='RETENIDA'&&DRUGS[k].book);
  const simple=SIMPLE_IDS.filter(id=>DRUGS[id].kind==='SIMPLE');
  const extra=2+Math.floor(Math.random()*35);
  if(game.day>=2&&roll<0.2){drugId=pick(abx);rxType='RETENIDA'}
  else if(game.day>=2&&roll<0.4){drugId=pick(ctl);rxType='RETENIDA'}
  else if(game.day>=2&&roll<0.55){drugId='methylphenidate';rxType='CHEQUE'}
  else if(game.day>=2){drugId=pick(simple)}
  if(game.day>=2&&Math.random()<0.3)rxType='ELECTRÓNICA';
  rxDate=rxExpiredDate(rxValidityMonths({drug:drugId}),game.day>=2?extra:60);
 }
 let rxRegWrong=null;
 if(kind==='check'&&game.day>=2&&Math.random()<0.3&&DRUGS[drugId]?.reg)rxRegWrong=wrongRegistry(drugId);
 // La receta electrónica también puede ser de cheque o de un medicamento controlado.
 if(kind==='electronic'&&game.day>=3&&Math.random()<0.35){drugId=['methylphenidate','clonazepam05','clotiazepam10'][Math.floor(Math.random()*3)];}
 const doctors=['Dra. Francisca Lagos','Dr. Héctor Silva','Dra. Verónica Cruz','Dr. Nicolás Paredes','Dra. Elisa Molina'];
 const portraitSeed=Math.floor(Math.random()*2147483647),idPortraitSeed=kind==='fakeid'?portraitSeed+917245:portraitSeed;
 const replacement=kind==='tmFraud'&&game.specialEvents.tmDetained?substituteTechnologist(game.day):null;
 const prescriber=replacement?.name||(kind==='podiatristRx'?'Pod. Camila Navarro':kind==='sicolasMuros'?'Dr. Nere Bridges':kind==='gordon'?'Dra. Alice Grooming':kind==='stolen'?'Dr. Ernesto Valdés':kind==='fakeDoctor'?'Dr. Simón Araya':kind==='specialCarlos'?'Dr. Ysela Creyó':kind==='tmFraud'?'TM. Mauricio Fuentes':kind==='chemy'?'Dra. Fixa Pilar':doctors[(game.day+n)%doctors.length]);
 const gaveId=kind==='gordon'?true:kind==='missingid'||kind==='aluminio'||kind==='tarotera'||kind==='abuelo'||kind==='specialCarlos'||kind==='chinese'||kind==='giftPaper'?false:['fakeid','idBirthDateFraud'].includes(kind)||Math.random()<0.65;
 // Si hay carnets falsos masculinos disponibles, parte de los casos de identidad falsa salen con ellos.
 const fakeSexes=kind==='fakeid'?Object.keys(FAKE_CARNETS).map(id=>CAST600[id].sex):[];
 const face=fakeSexes.length&&portraitSeed%2===0?(fakeSexes[Math.floor(portraitSeed/2)%fakeSexes.length]==='M'?'male':'female'):kind==='idBirthDateFraud'&&portraitSeed%2?'male':config[5];
 const patientName=['clubNocturno','tuguelExpired','tuguelFake','sicolasMuros','rufus','aluminio','tarotera','abuelo','chemy','cifunando','veniai','gordon'].includes(kind)?config[0]:kind==='chinese'?'No-Meh Wei':variedPatientName(face,config[0],kind);
 const info=replacement||doctorInfo(prescriber);
 const p={kind,name:patientName,drug:drugId,rxType,issue:config[3],quote:config[4],face,rut:rutFmt(r),rxRut:typeof rr==='number'?rutFmt(rr):rr,rxDate,folio,gaveId,prescriber,prescriberRegistered:kind!=='fakeDoctor',prescriberRut:info.rut,qty:1,doctorVerified:false,done:false,portraitSeed,idPortraitSeed,idUndercover:Math.random()<0.02,signature:info.signature};
 if(rxRegWrong){p.rxReg=rxRegWrong;p.issue='Número de Registro del medicamento errado.'}
 if(replacement)p.tmIssuerDay=game.day;
 if(kind==='fakeDoctor')p.prescriberRut=rutFmt(39900004);
 if(kind==='prescriberMismatch'){
  const another=doctors[(game.day+n+1)%doctors.length];
  p.prescriberRut=doctorInfo(another).rut;
 }
 if(kind==='stolen'){
  const roll=Math.random();
  p.stolenFolioDefect=roll<0.30?'signature':roll<0.60?'rut':'none';
  if(p.stolenFolioDefect==='signature')p.issue+=' Firma discordante.';
  if(p.stolenFolioDefect==='rut')p.issue+=' RUT del prescriptor mal escrito.';
 }
 if(kind==='prescriberTypo'||p.stolenFolioDefect==='rut')p.prescriberRut=info.rut.replace(/^\d/,digit=>digit==='3'?'2':'3');
 if(kind==='chinese'){p.rxType='NINGUNA';p.folio='';p.gaveId=false;p.note='Papel en chino';p.prescriber='—';p.prescriberRegistered=false;p.prescriberRut='—';}
 if(kind==='abuelo'){applyCatalogIdentity(p,CAST600[649]);p.rxType='NINGUNA';p.folio='';p.gaveId=false;p.note='Dulce de regalo';p.prescriber='—';p.prescriberRegistered=false;p.prescriberRut='—';p.quote=config[4];}
 if(kind==='tarotera'){applyCatalogIdentity(p,CAST600[648]);p.rxType='NINGUNA';p.folio='';p.gaveId=false;p.note='Carta Tarot';p.prescriber='—';p.prescriberRegistered=false;p.prescriberRut='—';p.quote='Tome, pa que sepa que hacer';}
 if(kind==='giftPaper'){p.rxType='NINGUNA';p.folio='';p.gaveId=false;p.note='Tarjeta publicitaria';p.prescriber='—';p.prescriberRegistered=false;p.prescriberRut='—';}
 if(kind==='clubNocturno'){p.rxType='NINGUNA';p.folio='';p.gaveId=false;p.note='Tarjeta del club nocturno';p.prescriber='—';p.prescriberRegistered=false;p.prescriberRut='—';Object.assign(p,{firstNames:'Príncipe',surnames:'Egg',idSex:'M',birthDate:'03/06/1998',registeredBirthDate:'03/06/1998',documentNumber:'03069845912',idIssued:'12/03/2023',idExpires:'12/03/2031',idDateSystem:2,noDocument:false});}
 // Aproximadamente 10% de atenciones ordinarias se presentan realmente sin identificación.
 // Se excluyen personajes especiales y casos de falsificación documental.
 p.noDocument=kind==='missingid'||kind==='aluminio'||(!isForgedIdentityCase(p)&&!['tuguelExpired','specialCarlos','chinese','clubNocturno','giftPaper','tarotera','abuelo','chemy','cifunando','veniai','gordon','bribe','tmFraud','podiatristRx'].includes(kind)&&Math.random()<0.10);
 if(p.noDocument){p.gaveId=false;p.issue='Paciente no porta documento de identidad.';}
 if(kind==='rufus')Object.assign(p,{rut:'N.N',rxRut:'N.N',gaveId:true,noDocument:false,
  idUndercover:false,docAuthenticity:'forged-novelty-card'});
 if(kind==='sicolasMuros'){
  Object.assign(p,{firstNames:'Sicolás',surnames:'Muros',birthDate:'05/06/1997',gaveId:true,noDocument:false,issue:config[3],
   clinic:'Clinica Kerito',prescriberRegistered:false,prescriberRut:rutFmt(39900003),signature:'N. Bridges',idUndercover:false});
 }
 if(kind==='cifunando'){Object.assign(p,{firstNames:'Cifunando',surnames:'Feruentes Crack',birthDate:'14/05/2001',noDocument:false,gaveId:true,idUndercover:false,prescriberRegistered:true,issue:config[3],quote:config[4]});}
 if(kind==='veniai'){Object.assign(p,{firstNames:'Veniai',surnames:'Rugoso',birthDate:'21/09/1988',documentNumber:'48217396Z',noDocument:false,gaveId:true,idUndercover:false,prescriberRegistered:true,issue:config[3],quote:config[4]});}
 if(kind==='gordon'){
  // Siempre el mismo carnet (foto de su primera versión, la más pesada). La huella es siempre válida.
  const visit=Math.max(1,Math.min(GORDON_VISITS,game.specialEvents?.gordonVisits||1));
  Object.assign(p,{firstNames:'Gordon',surnames:'Degadillo Barriga',birthDate:'14/03/1990',registeredBirthDate:'14/03/1990',documentNumber:'532018744',
   idIssued:'10/05/2022',idExpires:'10/05/2030',idValidityYears:8,idDateSystem:2,idSex:'M',confirmedIdSex:'M',
   noDocument:false,gaveId:true,idUndercover:false,prescriberRegistered:true,gordonVisit:visit,
   drug:visit<=GORDON_SWITCH_AFTER?'fentermina1875':'fentermina375',rxType:'CHEQUE',qty:1,
   issue:config[3],quote:GORDON_LINES[visit-1]||config[4]});
 }
 if(kind==='chemy'){Object.assign(p,{firstNames:'Chemy',surnames:'Araucanía',birthDate:'12/03/2001',noDocument:false,idUndercover:false,prescriberRegistered:true,issue:config[3],quote:config[4]});}
 if(kind==='aluminio'){applyCatalogIdentity(p,CAST600[641]);p.gaveId=false;p.noDocument=true;p.idUndercover=false;p.issue=config[3];p.quote=config[4];}
 if(kind==='specialCarlos'){p.rut='00.000.001-Z';p.rxRut=p.rut;p.birthDate='14/08/2000';p.gaveId=false;p.prescriberRegistered=true;p.prescriberRut=doctorInfo('Dr. Ysela Creyó').rut;p.signature=doctorInfo('Dr. Ysela Creyó').signature;}
 if(kind==='tuguelExpired'||kind==='tuguelFake'){p.name='Tuguel Pagaba';p.firstNames='Tuguel';p.surnames='Pagaba';p.rut=rutFmt(19876543);p.rxRut=p.rut;p.birthDate='14/07/1993';p.documentNumber='2018743602';p.gaveId=true;p.idUndercover=false;p.idPortraitSeed=p.portraitSeed;p.portraitModel=999;p.idPortraitModel=999;p.nationalityCode='CL';p.docAuthenticity=kind==='tuguelExpired'?'authentic-expired':'forged-license';}

 if(kind==='double'){
  const issueDay=Math.max(0,game.day-3),usedDay=Math.max(0,game.day-1);
  p.rxDate=dateOf(issueDay);
  p.priorRxUse={day:usedDay,issuedOn:issueDay,folio:p.folio,drug:p.drug,patient:p.name,rut:p.rut,qty:1,rxType:'ELECTRÓNICA',ref:'ARC-'+String(4200+game.day*19+n).padStart(6,'0')};
  game.priorRxUses=game.priorRxUses||[];
  if(!game.priorRxUses.some(u=>u.folio===p.folio))game.priorRxUses.push({...p.priorRxUse});
 }

 if(kind==='podiatristRx'){p.claimedTitle=info.title;p.gaveId=true;}
 if(kind==='tmFraud'){
  p.claimedTitle=tmTitle;
  p.gaveId=true;
  if(declaresTechnologistTitle(p))p.issue='Receta emitida por un tecnólogo médico no habilitado para prescribir en este caso.';
 }
 if(kind==='underage'){p.birthDate=MINOR_BIRTH_DATE;p.gaveId=true;}
 if(kind==='lookHair'){p.appearanceStyle='cabello';p.gaveId=true;}
 if(kind==='lookClothes'){p.appearanceStyle='ropa';p.gaveId=true;}
 if(kind==='lookAge'){p.appearanceStyle='tiempo';p.gaveId=true;}
 p.nationalityCode=kind==='clubNocturno'?'NO':['specialCarlos','giftPaper','tuguelExpired','tuguelFake','sicolasMuros','rufus','aluminio','tarotera','abuelo','chemy','cifunando'].includes(kind)?'CL':kind==='veniai'?'ES':kind==='gordon'?'US':kind==='chinese'?'CN':chooseNationality(kind==='underage'?YOUNG_FOREIGN_NATIONALITY_WEIGHTS:undefined);
 if(p.nationalityCode!=='CL'&&kind!=='chinese'&&kind!=='specialCarlos'&&kind!=='gordon'){
  const person=internationalName(p.nationalityCode,p.face,game.usedIdentityNames||[]);
  if(person){p.name=person.display;p.firstNames=person.first;p.surnames=person.last;}
 }else if(kind==='chinese'){
  p.name='No-Meh Wei';p.firstNames='No-Meh';p.surnames='Wei';
 }
 assignPatientModel(p);
 // La referencia del despacho anterior conserva exactamente la identidad definitiva del paciente.
 if(p.kind==='double'&&p.priorRxUse){
  p.priorRxUse.patient=p.name;p.priorRxUse.rut=p.rut;
  const previous=(game.priorRxUses||[]).find(x=>x.folio===p.folio&&x.drug===p.drug);
  if(previous){previous.patient=p.name;previous.rut=p.rut;}
 }
 initializeIdentityDocument(p,game.day);
 initializeForeignPrescriptionId(p);
 if(kind==='idBirthDateFraud'){
  const birth=parseCalendarDate(p.registeredBirthDate);
  const years=ageFromBirth(p.registeredBirthDate)>=36?15:-15;
  p.birthDate=printableDate(shiftYears(birth,years));
 }
 if(kind==='tuguelExpired'){p.idIssued='22/10/2018';p.idExpires='22/10/2026';p.idValidityYears=8;p.idDateSystem=2;}if(kind==='tuguelFake'){p.idIssued='16/11/2026';p.idExpires='16/11/2034';p.idDateSystem=2;}p.quote=patientDialogue(p);return p;
}

// ===== Diálogos personalizados (1.9.222) =====
// Estado de ánimo según la cara del sprite. Para sprites nuevos: mirar la hoja de contactos
// (gen/contact_sheet.py) y añadir el id aquí; lo que no esté listado se considera neutro.
const CAST_MOODS={752:'happy',756:'happy',757:'happy',759:'happy',772:'happy',776:'happy',777:'happy',781:'happy',786:'happy',789:'happy',797:'happy',806:'happy',
 702:'angry',742:'angry',709:'angry',749:'angry',720:'angry',704:'sad',744:'sad',712:'sad',703:'happy',743:'happy',710:'happy',713:'happy',716:'happy',723:'happy',724:'happy',727:'happy',730:'happy',733:'happy',748:'happy',
 615:'angry',651:'angry',659:'angry',668:'angry',673:'angry',684:'angry',
 658:'sad',665:'sad',677:'sad',686:'sad',698:'sad',
 633:'happy',635:'happy',638:'happy',640:'happy',645:'happy',646:'happy',649:'happy',652:'happy',657:'happy',671:'happy',676:'happy',683:'happy',689:'happy',697:'happy'};
function patientMood(p){const id=Number.isInteger(p?.idCatalogId)?p.idCatalogId:p?.catalogId;return CAST_MOODS[p?.catalogId]||CAST_MOODS[id]||'neutral'}
function dlgSeed(p,salt=0){const s=(Number(p?.portraitSeed)||0)>>>0;return ((((s^(s>>>5))+salt*40503)>>>0)*2246822519>>>0)>>>8}
function dlgPick(list,p,salt=0){return list[dlgSeed(p,salt)%list.length]}
// Pista en ~50 % de los casos con problema, siempre igual para el mismo paciente.
function dlgHasHint(p){return dlgSeed(p,99)%100<50}
const DLG_HINTS={
 typo:["El doctor la escribió corriendo y no la alcancé a revisar.","Me dictaron mis datos por teléfono, no sé si anotaron bien el RUT.","Ojalá no tenga errores, la secretaria la pasó en limpio apurada.","El médico me la dio entre dos pacientes, ni la leí.","En el consultorio había tanta gente que no alcancé a mirarla.","Le dije mi RUT a la enfermera por el vidrio, quizás lo anotó mal."],
 different:["Esta receta la sacó mi hermano a mi nombre... creo que puso otro RUT.","Los datos son de otra persona de la familia, pero el remedio es para mí.","Me la prestó una prima, es el mismo remedio, ¿no?","Es de mi pareja, pero el remedio es el mismo que me toca.","El doctor anotó los datos de mi mamá por error, creo.","Esa receta es mía, aunque salió con otros datos."],
 registry:["La receta la llenó la secretaria a la rápida, no sé si anotó bien el número.","El doctor la escribió de memoria; ojalá esté todo bien con el registro.","El número del registro lo anotaron a mano, ojalá se entienda.","Me la hicieron de apuro, no sé si copiaron bien el registro.","La secretaria pasó el número del cheque de memoria.","El doctor me dijo que el registro estaba al día, no sé si lo escribieron bien."],
 expired:["La receta es de hace unas semanas, pero el remedio se me acabó recién.","No había podido venir antes. Ojalá todavía valga.","Es la receta del mes pasado, ¿verdad que dura harto?","Fui al doctor hace rato, pero no me alcanzó la plata antes.","La receta tiene unas semanas, pero el doctor dijo que servía.","Se me pasó el día de retirarla, ¿igual se puede?","Estuve mal de salud y no pude venir antes."],
 double:["Ya retiré con esta misma receta, pero quería ver si acá me daban otra caja.","Me dijeron que el código de barras sirve más de una vez, ¿cierto?","Esta receta ya la usé esta semana, pero me sirve igual, ¿no?","Es la misma receta de ayer, pero perdí la caja.","Se me quedó la caja en la micro, ¿me da otra con esta receta?","Me dijeron que si el código es el mismo, lo puedo volver a usar.","Ya la usé en otra farmacia, pero allá se acabó el stock."],
 wrongtype:["El doctor me dio la receta blanca de siempre, también para este remedio.","Me dijeron que con receta simple se podía, ¿o no?","No tengo el cheque, pero la simple debería servir.","La secretaria me dijo que con esta receta bastaba.","Siempre me han dado este remedio con receta normal.","El doctor dijo que no hacía falta el cheque.","No me dieron la de cheque, pero es el mismo remedio de siempre."],
 electronicBad:["El código de barras no lee, no sé por qué... me lo mandaron por WhatsApp.","Me pasaron la receta como captura de pantalla, ¿sirve igual?","Me llegó un código por correo, pero parece que no funciona.","Imprimí la receta, el código quedó medio borroso.","Se lo mostré a mi hija y ella dice que sí lee.","El doctor me dijo que con esto bastaba."],
 idExpired:["El carnet se me venció hace poco, pero soy yo, mire la foto.","No he podido renovar el carnet, pero está todo en orden.","El carnet venció y no he tenido tiempo de renovarlo.","Tengo hora en el Registro Civil, pero recién la próxima semana.","Sé que está vencido, pero soy el mismo de siempre.","Se me pasó la fecha por poco, ¿no se puede igual?"],
 idFuture:["El carnet es nuevo, me lo dieron recién... creo que la fecha salió rara.","Lo retiré hace nada del registro; la fecha, no sé.","No sé por qué sale esa fecha, me lo entregaron así.","Me lo dieron esta semana, quizás se equivocaron.","Esa fecha debe ser un error del Registro Civil.","Lo saqué hace poquito, no he mirado bien los datos."],
 idSexMismatch:["El carnet tiene un dato malo, hace años que no lo corrijo.","Ese es mi carnet, aunque tiene un error.","Ahí salió mal una letra, es un error antiguo.","Nunca me lo han corregido, pero la persona soy yo.","En el Registro Civil cometieron un error con ese dato.","Siempre me preguntan lo mismo por ese carnet."],
 missingid:["Se me quedó el carnet en la casa. ¿Me atiende igual?","No traje la cédula, ¿se puede igual?","Salí corriendo y no alcancé a tomar la cartera.","Me robaron la billetera, el carnet iba ahí.","Dejé el carnet en el auto, ¿le muestro después?","Lo perdí la semana pasada y no he podido sacar el duplicado.","Está en la lavadora, se me quedó en el pantalón."],
 prescriberTypo:["El timbre del doctor salió medio borroso, no se lee bien el RUT.","El doctor anotó su RUT rapidito, creo que se equivocó.","La secretaria anotó el RUT del doctor rapidito.","El timbre salió medio corrido, no se lee bien.","No sé si el número es del doctor o de la clínica.","Creo que el doctor anotó mal su propio RUT."],
 prescriberMismatch:["Me atendió un doctor de reemplazo ese día, no sé con qué timbre firmó.","Ese día me vio otro profesional; el timbre es de otro doctor.","El doctor de siempre no estaba, me atendió su colega.","Ese día había un médico de turno distinto.","La receta la firmó otro doctor, pero el timbre es el mismo.","Me vio un residente y el timbre es del jefe."],
 impostor:["Ese es mi carnet, aunque ando con otra facha.","La foto es medio vieja, pero soy yo, créame.","Ando con otro look, pero soy el mismo del carnet.","Me veo distinto, pero esa foto es mía.","La foto es de hace unos años, ¡ha pasado el tiempo!","Mucha gente me dice que no me parezco al carnet."]
};
function dlgProblemKey(p){
 if(p.kind==='missingid')return 'missingid';
 // 1.9.222: si no trajo el documento, no puede decir que «se le venció» ni que la foto es suya.
 if(p.noDocument&&['idExpired','idFuture','idSexMismatch'].includes(p.kind))return 'missingid';
 if(['typo','different','expired','double','wrongtype','idExpired','idFuture','idSexMismatch','prescriberTypo','prescriberMismatch'].includes(p.kind))return p.kind;
 if(!isPaperEvent(p)&&p.kind!=='bribe'&&rxIsExpired(p))return 'expired';
 if(registryMismatch(p))return 'registry';
 if(p.rxType==='ELECTRÓNICA'&&(p.qrValidation==='invalid'||p.kind==='electronicRepeat'))return 'electronicBad';
 if(p.variantImpostor===true&&!p.noDocument)return 'impostor';
 return null;
}
const DLG_OPEN={
 angry:["¡Apúrate, weón!","Ya po, weón, no tengo todo el día.","Oye, weón, ¿vai a atender o no?","Puta la weá lenta, apúrate.","¡Ya po, weón, estoy atrasado!","Oye, ¿hay alguien ahí o qué, weón?","No me hagai esperar más, weón.","Llevo media hora parado, weón, atiende."],
 angryForeign:["¡Oiga, apúrese!","Llevo una hora esperando, ¡atienda ya!","Esto es una falta de respeto, atiéndame.","Disculpe, pero es demasiada la demora.","Me han tenido esperando de más.","Por favor, atiéndame de una vez."],
 sad:["Buenas... perdone la hora.","Hola... disculpe la molestia.","Buenas tardes, vengo medio cansado.","Buenas... qué día más largo.","Hola... perdone, ando con la cabeza en otra parte.","Buenas tardes... hoy no ando muy bien.","Hola, disculpe que insista, ando complicado."],
 happyOld:["¡Buenas tardes, hijito! Qué lindo día.","¡Hola, joven! Qué gusto verlo.","¡Buenas, mi niño! Dios lo bendiga.","¡Hola, hijito! Mire qué bonito el día.","¡Buenas tardes! Vine caminando y todo."],
 happy:["¡Buenas, buenas!","¡Hola, químico! ¡Qué gusto!","¡Buenas tardes! Qué día más lindo.","¡Hola, hola! Vengo de buen ánimo hoy.","¡Buenas! Qué bueno que se atiende rápido.","¡Qué tal, químico! ¿Cómo va ese día?","¡Buenas tardes! Hoy amanecí con todo."],
 old:["Buenas tardes, hijito.","Hola, joven. Con calma, por favor.","Buenas, mijito.","Buenas tardes, joven. Perdone que venga con tanta calma.","Hola, mi niño. Me cuesta un poquito caminar, disculpe.","Buenas, hijito. Dígame nomás si falta algo.","Buenas tardes. A mi edad uno se demora más, disculpe."],
 young:["Hola po, ¿qué tal?","Buenas, llevo rato en la fila.","Hola, ando apurado, ¿me ayuda?","Hola, ¿qué onda? Vengo de pasada.","Buenas, vengo saliendo de clases.","Hola, disculpe, tengo que volver al trabajo.","¡Hola! Ojalá sea rápido, tengo un examen."],
 neutral:["Buenas tardes.","Hola, químico.","Buenas.","Buenas tardes, ¿cómo está?","Hola, buenas.","Buenas, químico, ¿qué tal?","Buen día, ¿cómo le va?","Hola, buenas tardes. Disculpe la molestia.","Buenas tardes, ¿me atiende?"],
 VE:["Buenas, mi amigo.","Epa, buenas tardes.","Buenas, chamo.","Hola, buenas tardes, mi pana.","Epa, ¿cómo está todo?"],
 HT:["Bonjou, buenas tardes.","Bonswa, buenas tardes.","Hola, bonjou."],
 AR:["Buenas, che.","Hola, buen día.","Hola, ¿cómo andás?","Buenas, buen día.","Che, buenas."],
 PE:["Buenas, jefe.","Hola, joven.","Buenas, caserito.","Hola, buenas tardes, jefe.","Buenas, ¿qué tal?"],
 IT:["Buongiorno.","Ciao, buenas tardes.","Buonasera."],
 BO:["Buenas tardes, joven.","Hola, buenas tardes.","Buenas, joven, ¿cómo está?"],
 CO:["Buenas tardes, mi vecino.","Hola, ¿cómo le va?","Buenas, ¿qué más?","Hola, buenas tardes, a la orden."],
 EC:["Buenas tardes, joven.","Hola, buenas, ¿cómo está?","Buenas, amigo, ¿qué tal?","Hola, buen día."],
 BR:["Oi, boa tarde.","Olá, buenas tardes.","Boa tarde, ¿tudo bem?"],
 US:["Hi, buenas tardes.","Hello, good afternoon.","Hey, hola, ¿cómo está?"],
 DE:["Guten Tag.","Hallo, buenas tardes.","Guten Abend, buenas."],
 CN:["Hola, buenas tardes.","Hola, buenos días.","Buenas, disculpe la molestia."]
};
const DLG_ASK={
 "Control legal":["Vengo por mi {d}, el del control.","Me toca retirar el {d} del mes.","Traigo la receta del {d}, vengo con el tratamiento al día.","Es el {d} de siempre, el que retiro todos los meses.","Vengo a buscar mi {d}. Tengo control médico la próxima semana.","Necesito el {d}, no puedo quedarme sin el tratamiento.","El doctor me renovó la receta del {d}, aquí la traigo.","Vengo por el {d}. Ojalá esté en stock, el mes pasado me costó encontrarlo.","Retiro el {d}; ya sé que hay que dejar todo anotado en el libro."],
 "Salud mental":["Vengo por mi {d}, el que me dio el psiquiatra.","Necesito retirar el {d}, me hace bien.","Es mi {d}, el que me ayuda a dormir mejor.","Vengo por el {d}. El tratamiento va bien, gracias a Dios.","Me recetaron {d} hace unos meses, vengo por la renovación.","Necesito mi {d}; cuando me falta, se me complica la semana.","Traigo la receta del {d}, la psicóloga me dijo que no lo dejara.","Vengo por el {d}, mi psiquiatra me controla cada tres meses."],
 "Cardiovasculares":["Es para la presión, el {d}.","Vengo por mi {d}, el del corazón.","Traigo la receta del {d}; el cardiólogo me lo subió el mes pasado.","Mi {d}, el de todos los días con el desayuno.","Vengo por el {d}, me lo tomo desde hace años.","Necesito el {d}, la presión me ha andado alta.","Me tocó control y me renovaron el {d}.","Es el {d}, el que me dejó el doctor después del susto del corazón."],
 "Endocrinos y metabólicos":["Vengo por mi {d}, el del control mensual.","Necesito el {d}, no puedo quedarme sin tratamiento.","Traigo la receta del {d}; me hicieron los exámenes y salieron bien.","Es mi {d}, el del azúcar y todo eso.","Vengo por el {d}; la nutricionista dice que me está funcionando.","Me toca el {d} de este mes.","Necesito el {d}, me quedan dos pastillas nomás.","Vengo por mi {d}, el que me regula todo."],
 "Antiinfecciosos":["Me recetaron {d} por una infección.","Vengo por {d}, me dijeron que era urgente.","Traigo la receta del {d}; el doctor dijo que lo tomara completo.","Es el {d} que me mandaron por la garganta.","Necesito el {d} hoy mismo, llevo días con malestar.","Me dieron {d} en el consultorio, vengo a retirarlo.","Vengo por el {d}; el doctor insistió en que no lo dejara a medias.","Me mandaron {d} después del examen, ojalá me haga efecto pronto."],
 "Gastrointestinales y respiratorios":["Vengo por mi {d}, el de la crisis de la semana pasada.","Necesito el {d}, me ha tenido mal.","Traigo la receta del {d}; con el frío se me complica.","Es el {d} para el estómago, me da acidez todos los días.","Vengo por el {d}; el broncopulmonar me lo dejó indicado.","Me mandaron {d} para ver si se me pasa la tos.","Necesito el {d}, anoche casi no pude dormir.","Vengo por mi {d}, el de siempre cuando cambia el tiempo."],
 "Antiinflamatorios y relajantes":["Es por el dolor de espalda, necesito el {d}.","Me mandaron {d} por una contractura.","Traigo la receta del {d}; me tiene complicado el trabajo.","Vengo por el {d}, me duele hasta para agacharme.","Es el {d} que me recetó el traumatólogo.","Necesito el {d}, la rodilla me está matando.","Me dieron {d} después de la kinesiología.","Vengo por mi {d}, para el dolor de cabeza que no se me quita."],
 _:["Vengo por mi {d}. ¿Me revisa la receta?","Traigo la receta del {d}.","Vengo a retirar el {d}, aquí tengo la receta.","Necesito el {d}, me lo recetaron ayer.","¿Me puede entregar el {d}? Aquí está la receta.","Es el {d} que me mandó el doctor, ojalá esté disponible.","Vengo por el {d}; la receta está recién salida de la consulta.","Me tocaba retirar el {d}, aquí tengo todo.","Busco el {d}, la receta es de esta semana."]
};
const DLG_ASK_ANGRY=["Dame mi {d} de una vez, weón, llevo una hora aquí.","Ya po, mi {d}. La receta está bien, atiende no más, weón.","Yo vine por el {d}, no a conversar, weón.","Mi {d}, weón, rapidito que no tengo todo el día.","Oye, vengo por el {d}, la receta está bien, deja de mirarla.","Ya poh, el {d}, no me hagai perder más tiempo.","Dame el {d} y listo, weón, llevo una eternidad aquí."];
function dlgDrug(p){const d=DRUGS[p.drug];return d?`${d.name} ${d.mg}`:'remedio'}
function dlgAge(p){return ageFromBirth(fictionalIdDates(p).birth)||30}
function dlgIsCL(p){return !p.nationalityCode||p.nationalityCode==='CL'}
function dlgOpener(p){
 const mood=patientMood(p),age=dlgAge(p);
 if(mood==='angry')return dlgPick(dlgIsCL(p)?DLG_OPEN.angry:DLG_OPEN.angryForeign,p,1);
 if(mood==='sad')return dlgPick(DLG_OPEN.sad,p,1);
 if(!dlgIsCL(p)&&DLG_OPEN[p.nationalityCode]&&dlgSeed(p,2)%2===0)return dlgPick(DLG_OPEN[p.nationalityCode],p,1);
 if(mood==='happy')return dlgPick(age>=65?DLG_OPEN.happyOld:DLG_OPEN.happy,p,1);
 return dlgPick(age>=65?DLG_OPEN.old:age<=28?DLG_OPEN.young:DLG_OPEN.neutral,p,1);
}
function dlgArt(p){const n=String(DRUGS[p?.drug]?.name||'').trim().split(/\s+/)[0].toLowerCase();return /a$/.test(n)?'la':'el'}
function dlgFixArt(txt,p){return dlgArt(p)==='la'?txt.replace(/\bdel \{d\}/g,'de la {d}').replace(/\bel \{d\}/g,'la {d}').replace(/, el (del|de|que)\b/g,', la $1').replace(/\bel (que|del) (retiro|me)/g,'la $1 $2'):txt}
function dlgBody(p){
 const d=dlgDrug(p);
 const pool=patientMood(p)==='angry'&&dlgIsCL(p)?DLG_ASK_ANGRY:(DLG_ASK[DRUGS[p.drug]?.group]||DLG_ASK._);
 return dlgFixArt(dlgPick(pool,p,3),p).replace('{d}',d);
}
// Tipos que ya tienen líneas propias: solo se les antepone el humor si el paciente se ve enojado.
const DLG_OWN_LINES=['tuguelExpired','tuguelFake','minorGuardian','chemy','cifunando','veniai','gordon','specialCarlos','chinese','clubNocturno','tarotera','abuelo','giftPaper','tmFraud','underage','stolen','idBirthDateFraud','fakeid','aluminio','lookHair','lookClothes','lookAge','sicolasMuros','rufus','podiatristRx','fakeDoctor'];
const DLG_KEEP_PLAIN=['tuguelExpired','tuguelFake','minorGuardian','chemy','cifunando','veniai','gordon','specialCarlos','chinese','clubNocturno','tarotera','abuelo','giftPaper','aluminio','sicolasMuros','rufus','podiatristRx','idBirthDateFraud'];
const DLG_TAIL={"old":["Ojalá no se acabe el remedio, hijito, me cuesta venir hasta acá.","Mi nieta me acompaña, pero me dejó esperando afuera.","Hoy hace harto frío para andar en la calle.","Desde que enviudé me toca a mí hacer los trámites.","Esta farmacia siempre ha sido muy ordenada.","Ya me aprendí de memoria los nombres de los remedios.","Mi doctor dice que voy bien, ¡gracias a Dios!","Me vine temprano para no pillar la fila de la tarde."],"adult":["Salí del trabajo corriendo para llegar.","Ojalá me atiendan luego, tengo que ir a buscar a los niños.","Esta semana ha sido pesadísima.","Me encargaron que no se me olvidara retirar esto.","Con este tráfico casi no llego.","Me dijeron que acá atienden bien.","Qué fila más larga hoy, ¿no?","Mañana tengo que hacerme unos exámenes, ojalá salga todo bien."],"young":["Me escapé un ratito del trabajo para venir.","Mi mamá me encargó que no olvidara nada.","Tengo que volver a la u en media hora.","Esta fila no avanza nunca, ¿no?","Salí de turno y vine directo para acá.","Ojalá alcance a llegar al bus después de esto.","Mi papá estuvo pendiente toda la mañana de este remedio."]};
function dlgTail(p){
 const evT=DAY_EVENTS[game?.dayEvent]?.tails;
 if(evT&&dlgSeed(p,33)%100<55){const m0=patientMood(p);if(m0!='angry'&&m0!='sad')return dlgPick(evT,p,19)}
 if(dlgSeed(p,31)%100>=35)return '';
 const m=patientMood(p);if(m=='angry'||m=='sad')return '';
 const age=dlgAge(p);
 return dlgPick(age>=65?DLG_TAIL.old:age<=28?DLG_TAIL.young:DLG_TAIL.adult,p,17);
}
function patientDialogueBase(p){
 if((p.neighborId||p.moral)&&p.quote)return p.quote;
 if(DLG_KEEP_PLAIN.includes(p.kind))return baseDialogue(p);
 if(DLG_OWN_LINES.includes(p.kind)){
  const base=baseDialogue(p);
  return patientMood(p)==='angry'&&dlgIsCL(p)?`${dlgPick(DLG_OPEN.angry,p,1)} ${base}`:base;
 }
 const opener=dlgOpener(p);
 const key=dlgProblemKey(p);
 if(key&&dlgHasHint(p))return `${opener} ${dlgPick(DLG_HINTS[key],p,5)}`;
 const tail=dlgTail(p);
 if(p.noDocument)return `${opener} ${dlgBody(p)} ¿Me puede revisar la receta?${tail?' '+tail:''}`;
 return `${opener} ${dlgBody(p)}${tail?' '+tail:''}`;
}
// Frase que dice el paciente una vez tomada la decisión.
const DLG_REASON_SAY={'id-expired':'tengo el carnet vencido','id-missing':'no traje el carnet','id-date':'la fecha del carnet salió mala','doctor-rut':'al doctor se le equivocó el RUT','doctor-missing':'a la receta le falta un dato del doctor','patient-rut':'los datos no calzan','foreign-label':'al RUT le falta la glosa','rx-expired':'la receta está vencida','rx-registry':'el número de registro de la receta está malo','rx-date':'la fecha de la receta salió mala','rx-cheque':'me hicieron la receta en el formato equivocado','underage':'soy menor de edad','stock':'no hay stock','fridge':'el refrigerador está descompuesto'};
// Receta electrónica ya usada: al devolverla o destruirla el paciente se enoja siempre.
function electronicAngerDialogue(p,choice){
 const cl=dlgIsCL(p);
 const pool=choice==='destroy'
  ?(cl?['¡¿Me rompiste la receta, weón?! ¡Yo te alimento, culiao, esto no queda así!','¡Puta la weá! ¿Me la destruyes? ¡Ándate a la cresta, weón!','¡Weón, era mi receta! Ya poh, apúrate y dime qué hago ahora, culiao.']:['¡¿La destruyó?! ¡Esto es un abuso, voy a reclamar!','¡No tenía derecho a destruir mi receta! ¡Qué falta de respeto!'])
  :(cl?['¡¿Cómo que no me sirve, weón?! ¡Apúrate y arréglame esto, culiao!','Chuta la weá, ¿me la devuelves? ¡Ándate a la cresta, weón!','Yo te alimento, culiao... ya po, me la llevo, pero esto no queda así.']:['¡¿No me la acepta?! ¡Esto es inaceptable!','Qué falta de seriedad, me voy muy molesto.']);
 return dlgPick(pool,p,77);
}
function outcomeDialogueBase(p,decision,reportCategory,returnReason,correct){
 if(p.kind==='cifunando'&&decision==='dispense')return 'Muchas gracias, qué amable. Oye... qué vergüenza, pero no traigo plata para pagarte. ¿Me aceptas una carta Bolsillomón como pago? Es el Pudú Brasa, una de las más cotizadas.';
 const mood=patientMood(p),cl=dlgIsCL(p),say=DLG_REASON_SAY[returnReason]||'algo anda mal con mis papeles';
 const guilty=correct&&decision!=='dispense';
 const salt=(decision.length*13)+(returnReason?returnReason.length:0);
 const pk=list=>dlgPick(list,p,40+salt);
 if(p.kind==='aluminio')return 'Saco wea, el carnet es para dominar a las masas, por eso no progresai perkin';
 const angry=mood==='angry';
 if(['fakeDoctor','podiatristRx','tmFraud'].includes(p.kind)&&['seremi','police','retain'].includes(decision)){
  // El paciente fue engañado por un falso prescriptor: no sabe nada, se asusta y se confunde.
  return pk(['¿Cómo que no es médico? Yo... yo no sabía, me atendió en una consulta normal.','¡Ay, no! Yo no hice nada, solo fui a que me vieran. ¿Qué va a pasar ahora?','No entiendo... me dio la receta como cualquier doctor. Por favor, no me culpe a mí.','¿Falso? Pero si tenía timbre y todo... ¡Me asusté! Yo pagué la consulta de buena fe.']);
 }
 if(decision==='dispense'){
  if(angry)return pk(cl?['Por fin, weón. Chao.','Ya po, ¿ves que no era tan difícil? Chao.','Al fin, weón. Que te vaya mal... digo, buenas tardes.','Ya, weón, gracias po. Qué lata la espera.','Listo, weón, con eso me voy. Chao.','Al tiro po, weón, ¿era tanto? Chao.']:['Por fin. Gracias, aunque tardó una eternidad.','Al fin. Espero que la próxima vez sea más rápido.','Menos mal, ya era hora. Buenas tardes.']);
  if(!correct)return pk(['Gracias, químico. Que le vaya muy bien.','Listo, qué amable. Hasta luego.','Gracias, qué rápido. Que tenga buena jornada.','Perfecto, me retiro entonces. Gracias.','Muy amable, nos vemos.']);
  if(mood==='sad')return pk(['Gracias, de verdad... me hacía falta.','Gracias, químico. Que tenga buena tarde.','Se lo agradezco... no ha sido una semana fácil.','Gracias por su paciencia, de verdad.','Qué bueno poder llevarme esto. Gracias.']);
  if(mood==='happy')return pk(['¡Mil gracias! Que tenga un día precioso.','¡Gracias, químico! ¡Hasta la próxima!','¡Qué rápido y amable! Se lo agradezco mucho.','¡Perfecto! Me voy feliz, gracias.','¡Gracias, químico! Usted sí que atiende bien.','¡Qué alivio! Hasta luego, que le vaya espectacular.']);
  return pk(['Gracias, químico. Hasta luego.','Perfecto, muchas gracias.','Gracias, que le vaya bien.','Listo, eso era todo. Buenas tardes.','Gracias por la ayuda, químico.','Perfecto, me voy tranquilo. Hasta pronto.','Muy amable, muchas gracias.','Todo en orden entonces. Que esté muy bien.','Gracias, nos vemos el próximo mes.']);
 }
 if(decision==='return'){
  if(angry)return pk(cl?[`¡Weón, ${say} y por eso me mandas pa la casa! Yo te alimento, culiao.`,'¡¿Me la devuelves?! Puta la weá, apúrate y arréglalo, weón.','Ándate a la cresta, weón. Ya vuelvo, pero esto no queda así, culiao.',`Weón, ${say}... ¡no es pa tanto, apúrate!`]:['¡Esto es inaceptable! Volveré, pero me quejaré.','¿Me la devuelve? ¡Qué falta de respeto!']);
  if(mood==='sad')return pk([`Tiene razón, ${say}... perdone la molestia, vuelvo mañana.`,`Ay, ${say}. Qué pena, ya vuelvo con todo en orden.`,`Ya... ${say}. Voy a ver cómo lo soluciono.`,`Perdone, no me di cuenta de que ${say}. Vuelvo apenas lo arregle.`,`Qué lata... ${say}. Gracias por avisarme, químico.`]);
  if(mood==='happy')return pk([`¡Ah, es cierto, ${say}! Qué despistado soy. Vuelvo enseguida.`,`Jajá, ${say}. ¡Gracias por avisarme, químico!`,`¡Ups! ${say}. Menos mal que lo revisó, ya lo arreglo.`,`Jejeje, ${say}. ¡Qué cabeza la mía! Vuelvo mañana.`]);
  if(!correct)return pk(['Pero si mi receta estaba bien... bueno, voy a reclamar.','No entiendo qué pasó, pero vuelvo a revisar.','¿Segurísimo? A mí me parecía que estaba todo correcto.','Debe ser un error del doctor, voy a consultarle.','Qué raro, la revisé varias veces. Voy a averiguar.']);
  return pk([`Ya, entiendo, ${say}. Vuelvo cuando lo tenga listo.`,`Tiene razón, ${say}. Gracias por avisar.`,`Entendido: ${say}. Mañana vuelvo con todo arreglado.`,`Ah, ${say}. Está bien, voy a corregirlo.`,`Gracias por explicarme que ${say}. Vuelvo en cuanto pueda.`]);
 }
 if(decision==='seremi'){
  if(angry)return pk(cl?[correct?'¡¿Me vas a acusar a la SEREMI, weón?! ¡Qué te pasa, culiao!':'¡Weón, mi receta es verdadera! ¡Te vas a arrepentir, culiao!','Ándate a la cresta, weón. Que vengan no más, yo no tengo nada que esconder.','¡Yo te alimento, culiao! ¿Ahora me mandas a la SEREMI?']:['¡Esto es un abuso! ¡Llamaré a mi abogado!']);
  if(!correct)return pk(['Esto es un error, la receta es verdadera. Voy a reclamar.','¿La SEREMI? Pero si yo no hice nada malo...','Que revisen lo que quieran, yo no tengo nada que ocultar.','Es un malentendido, ya van a ver que la receta es legítima.','No puede ser... voy a hablar con mi doctor ahora mismo.']);
  if(mood==='sad')return pk(['Por favor, no... lo hice por necesidad, químico.','Perdóneme... no sabía qué más hacer.','No quería meterme en problemas... lo siento mucho.','Tenga piedad, es primera vez que hago algo así.']);
  if(mood==='happy')return pk(['Jejeje... bueno, valía la pena intentarlo.','Ay, me pillaron. Qué le vamos a hacer.','Ni modo, no se pierde nada con probar.','Uy, qué ojo tiene usted, químico.']);
  return pk(['Ya, me pilló. Fue una tontera.','Está bien... no pensé que lo iba a notar.','Tiene razón, no debí intentarlo.','Bueno... al menos fui sincero.']);
 }
 if(decision==='police'){
  if(angry)return pk(cl?['¡¿Carabineros, weón?! ¡Yo te alimento, culiao, esto no queda así!','Chuta, weón, ¿llamaste a los pacos? ¡Ándate a la cresta!','¡Suéltame, weón! ¡No hice nada, culiao!']:['¡No me toque! ¡Esto es una injusticia!']);
  if(!correct)return pk(['¡Se equivoca! Yo no hice nada, mire mis papeles.','Esto es un malentendido, llamen a mi doctor.','¿Policía? ¡Pero si todo está en regla, revise bien!','No tengo nada que esconder, pueden llamar a quien quieran.']);
  if(mood==='sad')return pk(['Por favor, no llame a Carabineros... tengo familia.','No quería llegar a esto, perdóneme.','Se lo ruego, no avise a nadie...','Fue una mala decisión, lo reconozco.']);
  return pk(['Está bien, está bien... voy con ellos, no hagamos escándalo.','Ya, me pillaron. No me resisto.','Está bien, hablaré con ellos. No quiero problemas.','Qué mala suerte... voy con ustedes sin problema.']);
 }
 // retain, keep-paper u otros
 if(angry)return pk(cl?['¡Oye, weón, devuélveme la receta! ¡Ladrón, culiao!','¿Te quedas con mi receta? ¡Apúrate y devuélvemela, weón!']:['¡Devuélvame mis papeles de inmediato!']);
 if(mood==='sad')return pk(['Está bien... me quedo sin nada entonces.','Ya... qué le vamos a hacer.','Y ahora, ¿cómo hago con mi tratamiento...?','Bueno... qué se le va a hacer.']);
 if(!correct)return pk(['Pero si es mía, ¿por qué se queda con ella?','No entiendo, pero bueno.','¿Se la queda? Bueno, si no hay otra opción...','Ya, quédesela, igual me iba a servir poco.']);
 return pk(['Está bien, como usted diga.','Ya, entonces me voy no más.','Entendido. Entonces me retiro.','Ya, que sea como usted dice, químico.']);
}


// ===== Diálogos ampliados (1.9.222) =====
// Más variedad al llegar (saludos, motivos y colas) y reacciones activas cuando se denuncia o retiene una receta.
// Las frases se combinan por paciente de forma determinista (dlgSeed), así que cada partida suena distinta.
(function extendDialogues(){
 const add=(arr,xs)=>{if(Array.isArray(arr))arr.push(...xs)};
 add(DLG_OPEN.angry,["¡Ya po, weón, atiende!","Oye, weón, hay más gente esperando, pero yo llegué primero.","¿Cuánto más hay que esperar, weón?","Weón, por la cresta, ¿es tan difícil atender?","¡Yo ni siquiera quería venir hoy, weón, apúrate!","Ya poh, weón, que se me enfría la sopa en la casa.","Aquí no se puede ni respirar, weón. Atiéndeme.","¡Buenas! Y sí, estoy enojado, weón, así que rapidito.","Weón, el estacionamiento me costó más que el remedio. Atiende.","Llevo más tiempo en esta fila que en mi trabajo, weón.","¿Me ve o no me ve, weón? ¡Aquí estoy!","Ya, ya, ya, no me mire así y atienda, weón.","Puta que cuesta que lo atiendan a uno, weón.","¡Ya po! Tengo hora con el dentista y voy atrasado, weón."]);
 add(DLG_OPEN.angryForeign,["Perdone, pero llevo demasiado tiempo esperando.","Por favor, atienda, estoy muy molesto con la demora.","Esto es una demora excesiva, atiéndame.","No tengo todo el día, atiéndame ahora.","Espero que esto sea rápido, ya perdí la paciencia.","Qué mala organización, atiéndame de una vez."]);
 add(DLG_OPEN.sad,["Buenas... perdone, ando medio perdido hoy.","Hola... disculpe, no he dormido bien.","Buenas tardes... gracias por esperarme.","Hola... espero no demorarme.","Buenas... es que no ha sido un buen mes.","Hola, químico... disculpe que venga con esta cara.","Buenas tardes... vengo directo del hospital.","Hola... perdone, se me hizo cuesta arriba salir hoy.","Buenas... gracias por atenderme, de verdad.","Hola... no sé ni por dónde partir."]);
 add(DLG_OPEN.happyOld,["¡Buenas, mijito! Qué bonito atiende usted.","¡Hola, hijito! Le traje un caramelito, ¿quiere?","¡Buenas tardes! Hoy me levanté con ganas de salir.","¡Qué gusto, joven! Ya casi somos familia.","¡Hola, mi niño! Con este solcito da gusto caminar."]);
 add(DLG_OPEN.happy,["¡Buenas! ¡Hoy me ganó el buen humor!","¡Hola, químico! Vengo a puro buenas vibras.","¡Qué tal! Hoy me sacaron una sonrisa en el metro.","¡Buenas tardes! Vengo feliz, mire.","¡Hola, hola! Qué orden más bonito tiene la farmacia.","¡Buenas! Me dijeron que aquí atienden regio.","¡Hola, químico! Hoy es de esos días buenos.","¡Buenas, buenas! Qué rico huele aquí.","¡Qué tal! Salí temprano del trabajo, así que feliz.","¡Hola! Me tocó fila corta, qué suerte la mía."]);
 add(DLG_OPEN.old,["Buenas tardes, joven. Me tomo mi tiempo, no se me desespere.","Hola, mijito. Dios lo bendiga por atender a los viejitos.","Buenas, hijito. Vengo con mi bastón y mi receta.","Buenas tardes. Perdone, ya no veo tan bien las letras chicas.","Hola, joven. Antes todo esto se hacía a mano, ¿sabe?","Buenas, mi niño. ¿Me puede hablar un poquito más fuerte?","Buenas tardes, joven. Vengo con calma, que no hay apuro.","Hola, hijito. Aquí vengo desde que abrió la farmacia.","Buenas, mijito. Me trajeron en auto, pero camino pa la entrada no más.","Buenas tardes. Disculpe, me demoro en sacar la receta del bolsillo."]);
 add(DLG_OPEN.young,["Hola, ¿cacha que ando medio apurado?","Buenas, vengo de la U y me quedan veinte minutos.","Hola, ¿qué tal? Vengo por encargo de mi mamá.","Buenas, ¿se puede rapidito? Tengo turno en una hora.","Hola po, vengo arrancando de una prueba.","¿Qué onda? Vengo a buscar un remedio, nada más.","Buenas, disculpe, vengo con la mochila llena y poco tiempo.","Hola, ando con el bus esperando afuera.","Buenas tardes, vengo saliendo del gimnasio, disculpe el olor.","Hola, vengo a lo que vengo y me voy, ¿ya?"]);
 add(DLG_OPEN.neutral,["Buenas tardes, vengo por un retiro.","Hola, buen día. Traigo una receta.","Buenas tardes, ¿cómo ha estado el día?","Hola, químico. Vengo de paso.","Buenas, ¿tiene un minuto para mí?","Buenas tardes. Voy a necesitar su ayuda con esto.","Hola, buenas. Vengo a retirar algo.","Buenas tardes, disculpe la fila.","Hola, buen día. Qué movimiento hay hoy.","Buenas, ¿cómo le ha ido hoy?","Buenas tardes, vengo con la receta en la mano.","Hola. Espero no interrumpirlo.","Buenos días... bueno, tardes ya. Buenas.","Hola, químico. Aquí le traigo lo mío."]);
 const BODY=["Vengo por el {d}, tal como me indicó el doctor.","Aquí está la receta del {d}, revise con calma.","Me mandaron a buscar el {d}, ojalá lo tenga.","Necesito el {d} para seguir con mi tratamiento.","Es mi {d} de siempre, ¿me lo puede entregar?","Me quedan solo un par de dosis del {d}, por eso vengo.","El doctor me dijo que no dejara de tomar el {d}.","Vengo a retirar el {d}; la receta está recién salida.","Me falta poco del {d}, así que quise venir hoy.","Traigo la receta del {d}, ojalá no haya problema.","Pasé por el médico y me recetó el {d}.","Quiero el {d}, el mismo que me dieron la otra vez.","Vengo por el {d}; el doctor me dijo que preguntara por el genérico.","Me recetaron el {d} esta semana y vengo a buscarlo.","Aquí tengo la receta del {d}, me la dieron hace un rato.","Necesito retirar el {d}; no quiero quedarme sin tratamiento.","Vengo a buscar el {d} para mi casa.","Es por el {d}; me lo recetaron para controlarme.","Quiero el {d}, por favor. Aquí está todo mi papeleo.","Me dijeron que aquí podía retirar el {d} sin problemas."];
 Object.keys(DLG_ASK).forEach(k=>add(DLG_ASK[k],BODY));
 add(DLG_ASK_ANGRY,["Mi {d}, weón, y sin cuento.","Dame el {d} y me voy, weón.","Dame el {d}, po, weón, que vengo apurado.","Mira, weón, la receta está buena: dame el {d}.","Dame el {d}, weón, ya po, que no es tan difícil.","Vengo por mi {d}, weón, no por una charla.","¡Mi {d}, weón! Ya me demoré de más.","Quiero el {d} y chao, weón.","Ya po, entrégame el {d} y no me revises tanto, weón.","Weón, es el {d}, el mismo de siempre, ¿cuál es el drama?"]);
 add(DLG_TAIL.old,["Ya casi no me acuerdo de cuándo empezó todo esto.","Mi señora siempre se encargaba de los remedios.","Con la edad una tiene que cuidarse.","Dígame nomás si tengo que firmar algo.","Hoy me tocó el bus lleno, qué barbaridad.","Mi hija me anotó todo en un papelito, por si acaso.","Ojalá me alcance hasta fin de mes.","Aquí me conocen hace años, ¿sabe?","El doctor me regaña si me olvido de tomarlo.","Gracias por la paciencia, hijito."]);
 add(DLG_TAIL.young,["Ojalá no me demore, tengo que entrar a clases.","Es la primera vez que vengo solo a esto.","Mi mamá me dijo que revisara bien la caja.","Después me tengo que ir corriendo al trabajo.","Se me había olvidado que ya se me acababa.","Me avisaron por WhatsApp que tenía que venir.","Ojalá no se acabe, que ya fui a otra farmacia.","Igual me da lata andar siempre con receta.","Tengo la batería del teléfono casi en cero.","Ando con la hora justa, perdone."]);
 add(DLG_TAIL.adult,["Con tanto trabajo casi se me pasa venir.","Espero que no haya problemas con el papeleo.","Llevo toda la semana postergándolo.","Ya me conozco el trámite de memoria.","Aprovecho que salí temprano.","Mi señora me pidió que no me demorara.","Siempre es un lío estacionar por aquí.","Con este calor da hasta lata salir.","Ojalá hoy no haya tacos para volver.","Qué rápido pasa el mes, ¿no?","Me dijeron que aquí son bien ordenados.","Todo sea por la salud, ¿no?","Mejor venir ahora que dejarlo para mañana.","Perdone si pregunto mucho."]);
})();

// Reacciones activas al ser denunciado o retenido: el paciente protesta, se excusa, negocia o se resigna con carácter.
const ACT_REACT={
 seremi:{
  angry:["¡¿A la SEREMI, weón?! ¡Mejor llámalos y ya verás quién se queda sin pega!","¡Ya po, llama a quien quieras, weón! ¡Yo igual no me voy callado!","¡Te pasaste de listo, weón! ¡Esto lo cuento en todo el barrio!","¡Weón, me estás cagando la vida por un papel!","¡Dame mi receta, weón, no tienes derecho a ponerte pesado!","¡Ya, denuncia no más, weón! ¡Pero te voy a dejar una reseña que no vas a olvidar!","¡Oye, weón! ¡Yo vengo hace años aquí y me tratas así!","¡Qué te pasa, weón! ¡Llama a SEREMI y que vean también cómo atiendes tú!","¡Ándate a la cresta, weón! ¡Esto es persecución!"],
  angryF:["¡Esto es una vergüenza! ¡Hablaré con alguien más arriba!","¡No tiene derecho a hacerme esto, exijo hablar con su jefe!","¡Denuncie lo que quiera, pero no me voy a callar!","¡Es un abuso total, presentaré un reclamo formal!"],
  sad:["No, por favor... no llame a la SEREMI... no quiero perder lo poco que tengo.","Ay, no... ¿y ahora qué voy a hacer? Por favor, piénselo.","Yo solo quería mi remedio... no me haga esto, químico.","Se lo suplico, deme una oportunidad...","Si llama a la SEREMI me van a quitar todo... tengo hijos.","Perdóneme, no pensé que fuera tan grave...","No me haga esto, por favor... lo voy a arreglar, se lo prometo.","Ay, Dios mío... no me acuse, se lo ruego."],
  happy:["Jajá, uy, me pilló feo. ¿Y si lo hablamos tranquilos?","Bueno, bueno, no hay que ponerse serios... ¿verdad?","Ay, qué ojo tiene. ¿Seguro que no podemos arreglarlo entre nosotros?","Jejeje... ya, ya, me ganó. ¿Y si me hace la vista gorda?","Ups. Bueno, el que no arriesga no gana, ¿no?","Ja, qué lástima. Pensé que iba a colar.","Mire, mejor lo dejamos en una broma, ¿le parece?","Ya po, no sea pesado, que fue solo una pruebita."],
  neutral:["Espere, espere, no llame todavía. Déjeme explicarle.","Esto tiene una explicación, se lo juro.","No hace falta llegar a eso, hablemos con calma.","Mire, no es lo que parece. Déjeme aclarar.","Usted está exagerando, esto se arregla conversando.","No se apresure, hay un malentendido.","Con todo respeto, creo que se está equivocando.","Si llama a la SEREMI, solo va a perder el tiempo.","Pare un segundo, déjeme hablar antes de que haga algo."]},
 police:{
  angry:["¡¿Carabineros, weón?! ¡Ni cagando me quedo aquí esperando!","¡Llama a los pacos, weón! ¡Que sepan qué clase de farmacia es esta!","¡No me toquen, weón! ¡Yo me voy solo!","¡Weón, esto es una exageración! ¡Cálmate tú!","¡Ya po, llámalos! ¡Pero después no vengas a llorar, weón!","¡Eres un sapo, weón! ¡Un sapo con delantal!","¡Oye, weón, devuélveme el carnet! ¡Yo me voy solo!","¡Weón, ni que fuera terrorista! ¡Es solo un carnet!"],
  angryF:["¡No llame a la policía! ¡Esto es un error!","¡Exijo un abogado, y exijo un intérprete!","¡Esto es un trato indigno, voy a denunciarlo!","¡Me voy de aquí y usted no puede impedírmelo!"],
  sad:["Por favor, no... mis hijos no saben nada de esto.","Carabineros no... se lo ruego, me van a perder el trabajo.","No tenía otra salida, se lo juro...","Ay, Dios... esto no lo quería para mi vida.","Déjeme ir, le prometo que no vuelvo nunca más.","Me va a arruinar la vida por un papel...","No llame, por favor... haré lo que me pida.","Estoy temblando... no me haga esto."],
  happy:["Jajá, ¿en serio va a llamar a los pacos? Qué exagerado...","Uy, uy, qué cara tan seria. ¿Es de verdad?","Eh... ¿y si le digo que era una broma?","Bueno, la vida da vueltas. Qué le vamos a hacer.","Qué lástima, me estaba cayendo bien este lugar.","Ya, ya, no se me alarme. Ni que hubiera robado un banco.","Ay, qué mala racha. Ya, llame, llame.","Jejeje, me parece que hoy no es mi día."],
  neutral:["Espere, no es necesario llamar a nadie. Se lo puedo explicar.","Por favor, no llame a la policía, hablemos primero.","Esto es un malentendido enorme.","No he hecho nada que merezca esto.","Piénselo bien antes de llamar, puede arrepentirse.","Esto se puede resolver sin la policía, créame.","Está bien, espere. No levante el teléfono todavía.","Con calma, con calma... no hay para tanto."]},
 retain:{
  angry:["¡Weón, esa receta es mía! ¡Devuélvemela ahora mismo!","¡No te la puedes quedar, weón! ¡Es mi papel!","¡Oye! ¡Dame eso, weón! ¡Qué te creís!","¡Weón, yo pagué esa consulta! ¡No es tuya!","¡Ya po, devuelve la receta, weón, no me pongai mañoso!","¡Pucha, weón! ¡Y yo con qué me voy ahora!","¡Dámela, weón! ¡Voy a ir al médico y vuelvo con tres como esa!"],
  angryF:["¡Devuélvame ese documento inmediatamente!","¡No puede quedarse con mis papeles! ¡Es ilegal!","¡Eso me pertenece, entrégueme la receta!","¡Esto es un robo, voy a reclamar!"],
  sad:["¿Y ahora cómo hago? Era lo único que tenía...","Se la queda... qué voy a hacer sin eso.","Ay... pagué una consulta entera por esa receta.","Por favor, devuélvamela... prometo no volver a molestar.","Con eso me tomaba el remedio todo el mes...","No sé cómo le voy a explicar esto a mi familia.","Está bien... pero igual duele, ¿sabe?"],
  happy:["Jajá, bueno, ¿y si la discutimos un poquito?","Uy, se queda con mi receta. ¡Qué mala suerte!","Ya, pues, que se quede con ella. Yo igual tengo otra... digo, ¡nada!","Bueno, bueno, ni modo. Qué le vamos a hacer.","Eh... ¿y si le pido que me la fotocopie?","Jeje, la receta era de adorno, no se preocupe.","Ya, pero no sea tan serio, ¿ya? Fue una prueba no más."],
  neutral:["Entonces me quedo sin receta. Qué difícil.","Mire, con todo respeto, esa receta es mía.","Podría explicarme por qué se la queda.","Déjeme ver al menos una copia, por favor.","No es lo que usted piensa, de verdad.","Me parece desproporcionado, pero bueno.","Está bien... aunque no estoy de acuerdo.","Deme al menos un papel que diga que me la quitó."]}
};
const ACT_EXCUSE={
 'seremi-rx':["Me la dio un doctor que conocí en una clínica, yo pensé que era de verdad.","Se la compré a un tipo que dijo que era médico, se lo juro.","Mi primo la sacó por mí, yo ni la miré.","La receta me llegó por WhatsApp, yo solo la imprimí.","Es que el doctor siempre firma así, no sé por qué hoy se ve distinto.","Se la pedí prestada a un amigo, solo quería el remedio.","Yo creía que así eran las recetas ahora.","El doctor me la dio en la calle, afuera de la posta.","Me la hicieron en un consultorio que ya cerró.","Yo solo necesito el remedio, no sé nada de timbres ni firmas.","La encontré en el bolsillo de un abrigo usado, qué sé yo.","Me cobraron tres lucas por ella, pensé que era legal.","La copié de una vieja, no pensé que fuera tan grave.","Ya la usé antes en otra farmacia y nadie dijo nada."],
 'police-id':["Ese carnet es de mi hermano, nos parecemos harto.","Perdí el mío y me prestaron este, no sabía que era un problema.","Me lo vendieron en el centro, dijeron que servía igual.","Es mi carnet, lo que pasa es que ahí salí raro en la foto.","Me lo imprimieron en una tienda, pensé que valía.","Mi papá me lo pasó, él ya no lo usa.","Lo tengo hace años, nunca nadie se quejó.","Mi tío lo mandó a hacer, yo ni lo pedí.","El que lo hizo me juró que pasaba en cualquier farmacia.","Le cambié el año porque se me borró.","Es que el verdadero lo tengo en la casa, me confundí.","Solo quería retirar un remedio, nada más."],
 'police-illegal-practice':["Él es amigo de la familia y siempre nos receta, nunca pasó nada.","Pensé que podía recetar, tiene hartos títulos en la pared.","Me cobró barato y me dijo que era válido.","En su consulta tiene hasta sello y timbre.","Yo no sabía que no podía hacer recetas.","Me lo recomendaron en el barrio, dicen que es muy bueno.","Siempre me ha atendido y me ha ido bien.","Era una consulta rápida, no revisé su título."],
 'retain-unreported':["Yo no sé qué le pasa a esa receta, así me la dieron.","Seguro hubo un error en la consulta.","Mi doctor siempre escribe así, no es culpa mía.","Si falta algo, llame al médico y se aclara.","Yo solo vine a retirar, no sé nada de trámites."],
 _:["No tengo idea, yo solo seguí lo que me dijeron.","Tiene que haber un error en alguna parte.","Yo vine de buena fe, se lo aseguro.","Ni siquiera yo entiendo qué pasó.","Es la primera vez que me pasa algo así.","Nadie me explicó que había que hacer más trámites."]
};
const ACT_EXIT={
 seremi:["Hágale, pues. Que revisen todo lo que quieran.","Ya, ya, me voy. Pero quedan avisados.","Voy a consultar con mi abogado, para que sepa.","Esto no se queda así, se lo digo desde ya.","Qué le vamos a hacer... me voy antes de empeorar esto.","Que quede constancia de que yo no quería problemas.","Está bien, está bien. Que haga su trabajo.","Con permiso, que ya me voy.","Nos vemos en otra instancia, entonces.","No vuelvo a pisar esta farmacia, se lo prometo."],
 police:["Ya vienen, ¿no? Bueno, esperaré afuera.","Voy a salir caminando, que no hagan escándalo.","Quiero hablar con un abogado antes de decir nada.","Que sea rápido, por favor, que me esperan en la casa.","Ya, vamos no más. No tiene para qué ponerse pesado.","Nunca debí haber venido hoy.","Me quedo aquí, pero que no me traten como delincuente.","Se arrepentirá de esto, ya verá."],
 retain:["Está bien, quédesela. Ya veré qué hago.","Voy a pedir otra, pero esto no me gustó nada.","Que quede constancia, entonces.","Vuelvo mañana a ver si se arregla algo.","Me voy, pero esto lo comento donde sea.","Ya... chao, no más.","Si cambia de opinión, aquí estaré.","No me quedan más ganas de discutir, adiós."]
};
const ACT_INNOCENT={
 seremi:["¡¿Yo?! ¡Si mi receta es verdadera! Llamen a mi doctor y verán.","No tengo nada que ocultar, pero esto es muy injusto.","Con todo respeto, se está equivocando. Voy a reclamar por escrito.","Que investiguen lo que quieran, mi conciencia está tranquila.","Esto es un error, y usted lo sabe. Voy a pedir una revisión.","Llevo años atendiéndome así y nunca nadie dijo nada.","¡Mi doctor va a escuchar de esto hoy mismo!","¿Con qué pruebas me acusa? Mi receta es auténtica."],
 police:["¡Yo no hice nada! Revise todo y ya verá.","¡Esto es un atropello! Voy a denunciarlo por falso testimonio.","Mi carnet es auténtico, llame a quien quiera.","No puede acusarme sin pruebas, tengo mis derechos.","¡Qué vergüenza que me trate como delincuente!","Mis papeles están en regla, y voy a demostrarlo.","Esto tendrá consecuencias para usted, se lo advierto.","Ya llamé a mi abogado desde aquí, para que sepa."],
 retain:["¡Esa receta es válida! No puede quedarse con ella.","Sin pruebas no tiene derecho a retenerla.","Voy a ir directo al médico y volveré con respaldo.","Esto es un abuso de autoridad.","Mi tratamiento se corta por su culpa, ¿lo sabía?","Pido que quede constancia de esta injusticia.","Si le pasa algo a mi salud, usted será responsable.","No entiendo por qué hace esto, la receta está en regla."]
};
const ACT_CODA={
 dispense:["Que le vaya bien con la pega.","Salude a los demás de mi parte.","La próxima vez le traigo algo rico.","Ojalá todos fueran tan correctos.","Nos vemos pronto, si Dios quiere.","Qué buen trato, de verdad.","Me voy con la conciencia tranquila.","Gracias por ser tan prolijo.","Dios lo bendiga por la paciencia.","Un gusto de nuevo, químico.","Cuídese harto.","Si todos atendieran así, otro gallo cantaría.","Voy a recomendar esta farmacia.","Que tenga una linda jornada."],
 return:["Qué lata, pero así son las cosas.","Voy a dejar todo listo para la próxima.","Menos mal que me avisó a tiempo.","Gracias por no mandarme así no más.","Mañana lo arreglo sin falta.","Me voy a anotar esto para no olvidarlo.","Se lo agradezco igual, aunque duela.","Perdone el trabajo extra.","Voy a hablar con mi doctor al tiro.","Mejor ahora que después, ¿no?","Voy directo a corregirlo.","Vuelvo con todo en orden, lo prometo."]
};
function actPick(list,p,salt){return dlgPick(list,p,salt)}
function actMoodKey(p){const m=patientMood(p);if(m==='angry')return dlgIsCL(p)?'angry':'angryF';return m==='sad'||m==='happy'?m:'neutral'}
const ACT_INNOC_PRE={
 angry:["¡Weón, estás loco! ¡Mi receta es de verdad!","¡Qué te pasa, weón! ¡Yo no hice nada!","¡Weón, es un abuso, no tienes ninguna prueba!","¡Ya po, weón! ¡Revisa mejor antes de acusar a la gente!"],
 angryF:["¡Esto es un insulto, yo no he hecho nada!","¡No tiene ningún derecho a acusarme!","¡Es un error y exijo una disculpa!"],
 sad:["Pero... si yo no hice nada malo...","Ay, no... ¿por qué me acusan a mí?","No entiendo... siempre he venido con todo en regla.","Me duele que piense eso de mí, químico."],
 happy:["Jajá, ¿yo? Debe ser una broma, ¿verdad?","Uy, qué susto. ¡Pero si todo está correcto!","¿En serio? Si hasta le traje la receta bien ordenadita.","Jeje, no, no, se equivocó de persona."],
 neutral:["Disculpe, pero hay un error.","Creo que se está equivocando conmigo.","Eso no es cierto, puedo demostrarlo.","No entiendo de dónde saca eso."]
};
function activeOutcomeDialogue(p,decision,reportCategory,correct,base){
 const kind=decision==='police'?'police':decision==='retain'?'retain':decision==='seremi'?'seremi':null;
 if(!kind)return base;
 if(['fakeDoctor','podiatristRx','tmFraud','cifunando','aluminio'].includes(p.kind))return base;
 const mood=actMoodKey(p);
 if(!correct){
  // Acusación injusta: el paciente reacciona con indignación y defiende su receta.
  return `${actPick(ACT_INNOC_PRE[mood],p,62)} ${actPick(ACT_INNOCENT[kind],p,63)}`;
 }
 const exc=ACT_EXCUSE[reportCategory]||ACT_EXCUSE._;
 const reaction=actPick(ACT_REACT[kind][mood],p,65);
 const roll=dlgSeed(p,66)%100;
 if(roll<45)return `${reaction} ${actPick(exc,p,67)}`;
 if(roll<75)return `${reaction} ${actPick(exc,p,67)} ${actPick(ACT_EXIT[kind],p,68)}`;
 return `${reaction} ${actPick(ACT_EXIT[kind],p,68)}`;
}
function codaOutcomeDialogue(p,decision,correct,base){
 const key=decision==='dispense'?'dispense':decision==='return'?'return':null;
 if(!key||patientMood(p)==='angry'||dlgSeed(p,69)%100>=50)return base;
 if(['fakeDoctor','podiatristRx','tmFraud','cifunando','aluminio'].includes(p.kind))return base;
 if(key==='dispense'&&!correct)return base;
 return `${base} ${actPick(ACT_CODA[key],p,70)}`;
}


// ===== Habla de extranjeros (1.9.222) =====
// Los pacientes de países que no hablan español lo intentan con dificultad, mezclando su idioma;
// los hispanohablantes conservan su giro regional. Es determinista por paciente (dlgSeed).
const DLG_LANG_SWAPS={
 BR:[[/\bmuchas gracias\b/gi,'muito obrigado'],[/\bgracias\b/gi,m=>/^G/.test(m)?'Obrigado':'obrigado'],[/\bpor favor\b/gi,'por favor'],[/\bno\b/g,'não'],[/\bNo\b/g,'Não'],[/\bmi\b/g,'meu'],[/\bmuy\b/g,'muito'],[/\bpero\b/g,'mas'],[/\btengo\b/g,'tenho'],[/\bvengo\b/g,'venho'],[/\bcon\b/g,'com'],[/\bahora\b/g,'agora'],[/\bsí\b/gi,'sim'],[/\btodo\b/g,'tudo'],[/\bpoco\b/g,'pouco']],
 US:[[/\bmuchas gracias\b/gi,'thank you very much'],[/\breceta\b/g,'prescription'],[/\bcarnet\b/g,'ID'],[/\bcédula\b/g,'ID'],[/\bsí\b/gi,'yes'],[/\bgracias\b/gi,'thank you'],[/\bpor favor\b/gi,'please'],[/\b(?:remedios?|medicamentos?)\b/g,'medicine'],[/\bpero\b/g,'but'],[/\bmi\b/g,'my']],
 HT:[[/\bmuchas gracias\b/gi,'mèsi anpil'],[/\bgracias\b/gi,m=>/^G/.test(m)?'Mèsi':'mèsi'],[/\bpor favor\b/gi,'souple'],[/\bsí\b/gi,'wi'],[/\bno\b/g,'non'],[/\bNo\b/g,'Non'],[/\bbuenas tardes\b/gi,m=>/^B/.test(m)?'Bonswa':'bonswa'],[/\bpero\b/g,'men'],[/\bcarnet\b/g,'carte']],
 CN:[[/\bmuchas gracias\b/gi,'xièxie'],[/\bgracias\b/gi,m=>/^G/.test(m)?'Xièxie':'xièxie'],[/\bsí\b/gi,'shì'],[/\b(el|la|los|las|un|una)\s/gi,''],[/\bpor favor\b/gi,'qǐng'],[/\bmi\b/g,'mi']],
 IT:[[/\bmuchas gracias\b/gi,'molte grazie'],[/\bgracias\b/gi,m=>/^G/.test(m)?'Grazie':'grazie'],[/\bpor favor\b/gi,'per favore'],[/\bsí\b/gi,'sì'],[/\bpero\b/g,'ma'],[/\by\b/g,'e'],[/\bbuenas tardes\b/gi,m=>/^B/.test(m)?'Buonasera':'buonasera'],[/\bmi\b/g,'mio'],[/\bno\b/g,'no']],
 DE:[[/\bmuchas gracias\b/gi,'vielen Dank'],[/\bgracias\b/gi,m=>/^G/.test(m)?'Danke':'danke'],[/\bpor favor\b/gi,'bitte'],[/\bsí\b/gi,'ja'],[/\bno\b/g,'nein'],[/\bNo\b/g,'Nein'],[/\bpero\b/g,'aber'],[/\by\b/g,'und']]
};
const DLG_LANG_PRE={
 BR:['Desculpa, ','Oi, ','Ah, '],US:['Sorry, ','Excuse me, ','Uh... sorry, '],HT:['Pardon, ','Euh... ','Souple, '],CN:['Ah... ','Duìbuqǐ, ','Hm... '],IT:['Scusi, ','Allora... ','Ecco, '],DE:['Entschuldigung, ','Ähm... ','Also, ']
};
const DLG_LANG_POST={
 BR:[' Né?',' Obrigado.',' Por favor.'],US:[' Please.',' Thank you.',' Sorry...'],HT:[' Souple.',' Mèsi.',' Wi?'],CN:[' Xièxie.',' Qǐng...',' Hǎo?'],IT:[' Grazie.',' Per favore.',' Va bene?'],DE:[' Bitte.',' Danke.',' Ja?']
};
const DLG_LANG_NOTE={
 BR:['Desculpa, meu espanhol é fraquinho.','Fala devagar, por favor, que eu me enrolo.','Eu entendo, mas falar é difícil.'],
 US:['Sorry, my Spanish is not so good.','Can you speak slowly, please? Más despacio.','I understand a little, hablo poquito.'],
 HT:['Mwen pa pale espanyol byen... perdón.','Parle lentement, souple. Poco a poco.','Mwen konprann ti kras, no mucho.'],
 CN:['我西班牙语不好... no hablo bien.','Más lento, por favor. 慢一点。','Yo entender poquito, perdón.'],
 IT:['Scusi, il mio spagnolo non è buono.','Più piano, per favore, más despacio.','Capisco un poco, ma parlo male.'],
 DE:['Entschuldigung, mein Spanisch ist nicht gut.','Langsam, bitte. Más despacio.','Ich verstehe wenig, perdón.']
};
const DLG_REGION_TAGS={
 VE:{post:[' ¿Verdad?',' Sin falla.',' Épale.'],pre:['Epa, ','Mira, ','Chamo, ']},
 PE:{post:[' ¿Ya, pe?',' Gracias, pe.',' ¿Sí?'],pre:['Oye, ','Mira, ','Disculpe, ']},
 BO:{post:[' ¿Sí pues?',' Gracias pues.',' Nomás.'],pre:['Mire, ','Disculpe, ','Oiga, ']},
 CO:{post:[' ¿Sí me entiende?',' Muchas gracias.',' A la orden.'],pre:['Mire, ','Veci, ','Hola, ']},
 EC:{post:[' ¿Ya?',' Gracias, nomás.',' ¿Sí?'],pre:['Mire, ','Disculpe, ','Oiga, ']},
 AR:{post:[' ¿Viste?',' Dale, gracias.',' Che.'],pre:['Mirá, ','Che, ','Disculpá, ']}
};
function dlgLang(text,p,salt=0){
 if(!text||!p)return text;
 const code=p.nationalityCode;
 if(['aluminio','chinese','sicolasMuros','rufus'].includes(p.kind)||DLG_KEEP_PLAIN.includes(p.kind))return text;
 const s1=dlgSeed(p,200+salt),s2=dlgSeed(p,300+salt),s3=dlgSeed(p,400+salt);
 const reg=DLG_REGION_TAGS[code];
 if(reg){
  let t=text;
  if(code==='AR'){t=t.replace(/\bpuede\b/g,'podés').replace(/\bquiere\b/g,'querés').replace(/¿me (puede|podés) revisar/g,'¿me podés revisar').replace(/\btiene\b/g,'tenés')}
  if(s1%3===0)t=reg.pre[s2%reg.pre.length]+t.charAt(0).toLowerCase()+t.slice(1);
  else if(s1%3===1&&salt!==2&&/[.?!]$/.test(t)&&t.length<170)t+=reg.post[s2%reg.post.length];
  return t;
 }
 const swaps=DLG_LANG_SWAPS[code];if(!swaps)return text;
 let t=text;
 for(const [re,to] of swaps)t=t.replace(re,to);
 if(code==='BR')t=t.replace(/Obrigado\b/g,p.face==='female'?'Obrigada':'Obrigado').replace(/\bobrigado\b/g,p.face==='female'?'obrigada':'obrigado');
 if(s1%100<55)t=DLG_LANG_PRE[code][s2%3]+t.charAt(0).toLowerCase()+t.slice(1);
 if(s2%100<45&&salt!==2&&/[.?!]$/.test(t)&&t.length<190)t+=DLG_LANG_POST[code][s3%3];
 if(s3%100<45)t+=' '+DLG_LANG_NOTE[code][s1%3];
 return t;
}
function patientDialogue(p){return dlgLang(patientDialogueBase(p),p,1)}
function outcomeDialogue(p,decision,reportCategory,returnReason,correct){
 {const nbLine=neighborOutcomeLine(p,decision,correct);if(nbLine)return dlgLang(nbLine,p,2)}
 let base=outcomeDialogueBase(p,decision,reportCategory,returnReason,correct);
 base=activeOutcomeDialogue(p,decision,reportCategory,correct,base);
 base=codaOutcomeDialogue(p,decision,correct,base);
 return dlgLang(base,p,2);
}
const DLG_OWN_POOLS={"noDoc":["Buenas, vengo por este medicamento. ¿Me puede revisar la receta?","Hola, traigo esta receta. ¿Todo en orden con ella?","Buenas tardes, vengo a retirar lo que dice la receta, ¿me ayuda?","Disculpe, ¿me puede revisar la receta? Vengo por el medicamento.","Hola, químico. Aquí tengo la receta, a ver si está todo bien.","Buenas, me mandaron a retirar este remedio. ¿Revisa la receta?","Hola, vengo con la receta del doctor. ¿Me la mira, por favor?","Buenas tardes, solo traje la receta. ¿Se puede retirar así?"],"lookHair":["La foto es de antes de cambiarme el pelo. Si quiere, verificamos mi huella.","Me teñí hace poco y en el carnet salgo con otro color. ¿Verificamos la huella?","En el carnet salgo con el pelo largo, ahora lo llevo corto. La huella no miente.","Sé que no me parezco a la foto, el pelo me cambió. Puede revisar mi huella.","Me corté el pelo por el verano, así que salgo distinto. ¿Me toma la huella?","Antes tenía el pelo de otro color, ahora vengo cambiado. Verifique mi huella si quiere.","Ese carnet es de cuando usaba otro peinado. Tengo la huella para comprobarlo.","La foto del carnet es antigua, el pelo ya no es el mismo. ¿Pasamos a la huella?","Me hice un cambio de look, pero soy yo. Si duda, confirme con la huella."],"lookClothes":["Andaba con otra pinta cuando renové el carnet. ¿Le sirve mi huella?","En la foto salgo de terno, hoy vengo de otra forma. Puede revisar mi huella.","La foto me la sacaron con uniforme del trabajo; hoy ando de civil. ¿Verifica la huella?","Ese día andaba con lentes y gorro, hoy no. La huella confirma que soy yo.","Me saqué la foto con otra ropa y otro estilo. Si quiere, tomamos la huella.","En el carnet salgo muy arreglado, hoy vengo casual. ¿Me revisa la huella?","Cuando me tomaron la foto andaba con un estilo más formal. Verifique con la huella.","Salgo con otra facha en el carnet, pero la huella es la misma.","La foto del carnet es de otra temporada: otra ropa, otro estilo. ¿Le muestro la huella?"],"lookAge":["Los años pasan para todos, ¡menos para la foto del carnet! ¿Me revisa la huella?","Esa foto es de otra época de mi vida, qué le vamos a hacer. La huella sigue igual.","Estoy distinto a la foto, lo sé: pasaron los años. ¿Verificamos mi huella?","Ese carnet ya tiene tiempo, y se nota en mi cara. Pruebe con la huella.","La foto del carnet es de otra época, ¡pero soy yo! La huella lo confirma.","La vida pasa... y la foto quedó en el pasado. ¿Me toma la huella?","Me ven distinto porque la foto es vieja, pero la identidad es la misma. Revise la huella.","El tiempo pasa y la cara cambia. Mejor verifiquemos con la huella."],"fakeid":["Lo de la fotografía es por el cambio de look, se lo juro. ¿Me atiende?","Sé que no me parezco mucho a la foto, pero soy yo. ¿Me atiende igual?","Esa foto es vieja, ando distinto, pero el carnet es mío.","Es mi carnet, de verdad. Me cambié mucho desde que me tomaron la foto.","Pucha, siempre me preguntan lo mismo con esta foto. Soy yo, créame.","Sí, la cara cambia, pero el carnet es mío. ¿Podemos seguir?","No es de nadie más, es mi carnet. ¿Hay algún problema con la foto?","¿Por qué mira tanto el carnet? Es mío, yo solo vengo por mi remedio.","Si quiere pregúnteme lo que sea del carnet, es mío."],"underage":["Tengo 17. La receta está a mi nombre, pero me dijeron que viniera con un adulto...","Mi mamá me mandó sin nadie más, dice que usted igual me atiende.","Soy menor, pero la receta es mía. ¿No me la puede entregar igual?","Vine sin mis papás porque trabajan. Aquí está la receta.","Es mi medicamento de siempre, solo que hoy mi papá no pudo venir.","Me dijeron que si traía la receta no habría problema, aunque sea menor.","Mi abuela me pasó la receta y la plata, ¿se puede?"],"stolen":["Vine de lejos y estoy apurado. ¿Por qué revisa ese número de folio tres veces?","Es una receta nueva, recién me la dieron. No sé por qué se demora tanto.","Tengo el auto mal estacionado y poco tiempo. ¿Falta algo?","La receta me la pasó un conocido... digo, mi doctor. Está todo bien.","¿Por qué tanta vuelta con el folio? Es solo una receta.","Vengo de otra comuna, por eso no me conocen aquí.","Si es por el folio, yo no sé de eso, solo me pasaron la receta."],"fakeDoctor":["Este doctor es nuevo. Tiene la consulta al lado de la feria, creo...","No conozco mucho al doctor, me lo recomendó una vecina.","La consulta queda en un segundo piso, arriba de un local. Me atendió rapidísimo.","El doctor me cobró en efectivo y me entregó la receta al tiro.","Es la primera vez que voy con este doctor, ¿hay problema?","No sé mucho de él, pero me dijo que era especialista."],"tmDecl":["Me dieron esta receta en la consulta. Me dijeron que podía retirar el medicamento acá.","La atención fue con un profesional de la salud, nos pidieron retirar acá.","Me dijeron que con esta firma bastaba, ¿está todo bien?","Yo no entiendo mucho de timbres, solo sé que me atendieron en la consulta.","El profesional me explicó el tratamiento, la receta es esta."],"tmNoDecl":["Me aseguró que era médico. Mire el timbre, está clarito... ¿por qué lo mira tanto?","El doctor se presentó como médico, tiene hasta diploma en la pared.","Es un doctor muy amable, me atendió rapidísimo. ¿Qué tiene la receta?","Ese timbre lo vi en la consulta, estaba el diploma colgado.","Me dijeron que era médico general. ¿Pasa algo con la firma?"]};
function dlgOwn(p,key){return dlgPick(DLG_OWN_POOLS[key],p,8)}
function baseDialogue(p){
 if(p.kind==='tuguelExpired')return '¡Qué pasa, papito! ¿Me da el medicamento? Traigo el carnet acá.';
 if(p.kind==='minorGuardian')return p.quote;
 if(p.jorge||p.kind==='cifunando'||p.kind==='veniai'||p.kind==='gordon')return p.quote;
 if(p.kind==='chemy')return 'Muuu... digo, buenas tardes. Vengo por mi fenbendazol al 25 %, aquí está la receta.';
 if(p.kind==='tuguelFake')return '¡Ya po, papito! Ahora sí traje el documento renovado. ¿Estamos listos?';
 if(p.kind==='specialCarlos')return '¡Buenas! Tengo una receta de clotiazepam de 10. El carnet lo tengo aquí por si lo necesita.';
 if(p.kind==='chinese')return '年轻人，收下吧。这份礼物会让你受益一生。';
 if(p.kind==='clubNocturno')return 'Yo era de noruega papito, fama maxima, anda a pasarlo bien';
 if(p.kind==='tarotera')return 'Tome, pa que sepa que hacer';
 if(p.kind==='abuelo')return 'Se le nota cansado, joven. Tome un dulce, que con algo rico se arregla el día.';
 if(p.kind==='giftPaper')return 'No vengo a comprar nada, joven. Le dejo esto de recuerdo. No me haga preguntas.';
 if(p.kind==='tmFraud')return dlgOwn(p,declaresTechnologistTitle(p)?'tmDecl':'tmNoDecl');
 if(p.kind==='underage')return dlgOwn(p,'underage');
 if(p.kind==='stolen')return dlgOwn(p,'stolen');
 if(p.kind==='idBirthDateFraud')return p.quote;
 if(p.kind==='fakeid'&&p.catalogId===618)return 'Soy yo el del carnet por si acaso, me corté el pelo';
 if(p.kind==='fakeid')return dlgOwn(p,'fakeid');
 if(p.kind==='aluminio')return 'estos weones quieren puro controlarnos';
 if(p.noDocument)return dlgOwn(p,'noDoc');
 if(p.kind==='lookHair'||p.kind==='lookClothes'||p.kind==='lookAge')return dlgOwn(p,p.kind);
 if(p.kind==='sicolasMuros'||p.kind==='rufus'||p.kind==='podiatristRx')return p.quote;
 if(p.kind==='fakeDoctor')return dlgOwn(p,'fakeDoctor');
 if(p.nationalityCode==='VE')return ['Vengo por mi receta. Traje todos los papeles, creo.','¿Me ayuda con esto? Siempre me confundo con el tipo de receta.'][p.portraitSeed%2];
 if(p.nationalityCode==='HT')return ['Buenas tardes, ¿me revisa la receta?',p.gaveId?'Aquí están la receta y la cédula.':'Tengo la cédula si la necesita.'][p.portraitSeed%2];
 if(p.nationalityCode==='AR')return ['Buenas, ¿está bien todo en esta receta?','Estoy esperando desde temprano, pero revísela con calma.'][p.portraitSeed%2];
 if(p.nationalityCode==='PE')return ['Disculpe, químico, ¿me puede revisar el folio?',p.gaveId?'Hola, aquí están la receta y el carnet.':'Hola, traigo el carnet por si lo necesita.'][p.portraitSeed%2];
 if(p.nationalityCode==='IT')return p.gaveId?'Buongiorno, aquí están la receta y mi identificación.':'Buongiorno, ¿puede revisar mi receta?';
 if(p.nationalityCode==='BO')return ['Buenas tardes, joven. ¿Me puede revisar la receta?',p.gaveId?'Aquí tiene la receta y mi cédula.':'Tengo mi cédula por si la necesita.'][p.portraitSeed%2];
 if(p.nationalityCode==='CO')return ['Hola, buenas tardes. ¿Me colabora revisando la receta?',p.gaveId?'Aquí le dejo la receta y la cédula, con mucho gusto.':'Tengo la cédula por si la necesita, a la orden.'][p.portraitSeed%2];
 if(p.nationalityCode==='EC')return ['Buenas tardes, joven. ¿Me ayuda a revisar la receta?',p.gaveId?'Aquí está la receta y mi cédula.':'Tengo mi cédula si la necesita, nomás.'][p.portraitSeed%2];
 if(p.nationalityCode==='BR')return ['Oi, boa tarde. ¿Me puede revisar la receta, por favor?',p.gaveId?'Aquí están la receta y mi identidad, obrigado.':'Tengo mi documento si lo necesita, obrigado.'][p.portraitSeed%2];
 if(p.nationalityCode==='US')return ['Hi, good afternoon. Perdón, mi español es básico. ¿Está bien mi receta?',p.gaveId?'Here is my prescription and my passport card.':'I have my passport card if you need it.'][p.portraitSeed%2];
 if(p.nationalityCode==='DE')return 'Guten Tag, buenas tardes. ¿Necesita comprobar mi cédula?';
 if(p.nationalityCode==='CN')return [p.gaveId?'Hola, aquí están mi receta y el carnet.':'Hola, tengo el carnet si lo necesita.','Buenos días. ¿Me confirma si el medicamento está disponible?'][p.portraitSeed%2];
 const age=ageFromBirth(fictionalIdDates(p).birth)||30;
 const pool=age>=65?[
  p.gaveId?'Hijito, aquí están la receta y mi carnet.':'Hijito, vengo por mis remedios. Si necesita mi carnet, está en la cartera.',
  'Me trajeron en colectivo para esto. ¿Me revisa la receta con calma, por favor?',
  'Tengo la receta doblada desde el lunes, pero aún se lee. ¿Verdad que sí?'
 ]:age<=28?[
  'Disculpe, llevo media hora en la fila. ¿Está todo correcto con la receta?',
  p.gaveId?'¡Hola! Aquí están el carnet y la receta.':'¡Hola! ¿Tengo que mostrar el carnet también?',
  'El médico me la envió después de la clase. ¿Me dice si falta algo?'
 ]:[
  'Buenas tardes. ¿Me puede revisar esta receta?',
  'Hola, químico. Me dijeron que este medicamento estaba disponible acá.',
  'Hoy he tenido un día larguísimo. Ojalá el trámite sea rápido.'
 ];
 return pool[(p.portraitSeed||0)%pool.length];
}
// El menor devuelto vuelve al día siguiente con su papá.
function queueMinorGuardian(p){
 if(!p||p.kind!=='underage'||p.guardianQueued)return;
 p.guardianQueued=true;
 game.minorGuardianQueue=game.minorGuardianQueue||[];
 game.minorGuardianQueue.push({due:game.day+1,son:{name:p.name,rut:p.rut,catalogId:p.catalogId,drug:p.drug,qty:p.qty||1}});
 record(`${p.name} es menor de edad: deberá volver con un adulto.`);
}
// El papá es siempre el mismo: Óscar Hidalgo Campos (ficha 626, reservada: no sale como paciente normal).
const GUARDIAN_FATHER_ID=626;
function pickGuardianRecord(){return CAST600[GUARDIAN_FATHER_ID]}
function makeMinorGuardianVisit(son){
 const rec=pickGuardianRecord();if(!rec)return null;
 let p=null;
 for(let k=0;k<20;k++){p=makePatient('controlled',70+game.day+k);if(p.nationalityCode==='CL')break}
 for(const key of ['idCatalogId','variantImpostor','appearanceStyle','extraPortraitId','catalogId','portraitModel','idPortraitModel','registeredBirthDate','docAuthenticity','idIssued','idExpires','confirmedIdSex','idSex','documentNumber'])delete p[key];
 p.idDateSystem=0;
 applyCatalogIdentity(p,rec);
 initializeIdentityDocument(p,game.day);
 p.registeredBirthDate=p.birthDate;
 Object.assign(p,{kind:'minorGuardian',guardianVisit:true,sonName:son.name,sonCatalogId:son.catalogId,
  rxPatientName:son.name,rxRut:son.rut,drug:son.drug,qty:son.qty||1,rxType:'RETENIDA',
  gaveId:true,noDocument:false,idUndercover:false,prescriberRegistered:true,
  callStatus:null,callResponder:null,callRejected:false,callAttempts:0,identityScan:null,done:false,
  rxDate:dateOf(game.day),folio:String(7400+game.day*31).padStart(6,'0'),
  issue:'Menor de edad acompañado por su padre; carnet y receta en regla.',
  quote:`Vengo con mi hijo ${String(son.name).split(' ')[0]}. Ayer le devolvieron la receta por ser menor. Aquí está mi carnet.`});
 if(DRUGS[p.drug]?.stockControl&&game.stock[p.drug]<p.qty)game.stock[p.drug]=p.qty;
 return p;
}
function addMinorGuardianVisits(){
 const queue=game.minorGuardianQueue||[];
 const ready=queue.filter(entry=>entry.due<=game.day);
 game.minorGuardianQueue=queue.filter(entry=>entry.due>game.day);
 ready.forEach((entry,i)=>{
  const p=makeMinorGuardianVisit(entry.son);
  if(p)game.patients.splice(Math.min(2+i,game.patients.length),0,p);
 });
}
// Desenlaces de las denuncias: siempre dentro de la historia, con el paciente reaccionando.
function authorityStory(kind,p){
 const n=escapeText(String(p?.firstNames||p?.name||'El paciente').trim().split(/\s+/)[0]);
 let h=0;for(const c of String((p?.folio||'')+(p?.name||'')))h=(h*31+c.charCodeAt(0))>>>0;
 const pick=list=>list[h%list.length];
 if((kind==='police-illegal-practice'&&['podiatristRx','tmFraud'].includes(p?.kind))||(kind==='seremi-rx'&&p?.kind==='fakeDoctor'))return pick([
  `La denuncia apunta a quien firmó la receta, no a ${n}. Los investigadores se llevan el timbre y los talonarios. ${n} se queda pálido en el mesón: «¿Cómo...? Yo pensé que era doctor de verdad. Me dio mucho susto, químico, no sabía nada».`,
  `Carabineros y la SEREMI abren una investigación contra el falso prescriptor. ${n} no puede creerlo: «¿Entonces la consulta era mentira? Yo pagué de buena fe... ¿Qué hago ahora con mi tratamiento?».`,
  `El caso queda en manos de la autoridad, que va tras el prescriptor. ${n} tiembla un poco y murmura: «Yo no sabía, de verdad. Gracias por avisarme... estoy muy asustado».`
 ]);
 if(patientMood(p)==='angry'&&dlgIsCL(p)){
  if(kind==='seremi-rx')return pick([
   `Una fiscalizadora de la SEREMI levanta el acta y cursa la multa. ${n} revienta: «¡Weón, qué abuso! ¡Yo te alimento, culiao!». Firma de mala gana y se va dando un portazo.`,
   `La autoridad sanitaria cursa la multa. ${n} la lee, se pone rojo y suelta: «¡La weá injusta! ¡Ándate a la cresta, químico!». Igual firma el acta.`
  ]);
  if(kind==='police-bribe')return pick([
   `Carabineros llega y detiene a ${n} por ofrecer plata a cambio de un medicamento. Mientras lo suben al furgón grita: «¡Suéltenme, weones! ¡Esto no queda así, culiao!».`,
   `Dos carabineros entran a la farmacia y se llevan a ${n}, que va protestando: «¡Apúrense, weones, si no hice nada!».`
  ]);
  return pick([
   `Carabineros llega a la farmacia y se lleva a ${n}, que grita desde la puerta: «¡Yo te alimento, culiao! ¡Ándate a la cresta!».`,
   `Dos carabineros detienen a ${n}, que se resiste y vocifera: «¡Suéltame, weón! ¡Esto es un abuso, culiao!».`
  ]);
 }
 if(kind==='seremi-rx')return pick([
  `Una fiscalizadora de la SEREMI levanta el acta y cursa la multa. ${n} la lee en silencio, se frota la frente y murmura: «No lo vuelvo a hacer, químico. Se lo juro».`,
  `La autoridad sanitaria cursa la multa y deja una copia del acta sobre el mesón. ${n} firma con la mano temblorosa: «Fue una tontera mía... No va a volver a pasar».`,
  `Llega el aviso de la SEREMI: multa por presentar una receta que no era legítima. ${n} baja la voz y dice, mirando el suelo: «Perdone la molestia. Aprendí la lección».`,
  `El acta sanitaria queda firmada y la multa, cursada. ${n} se ajusta la chaqueta y se despide: «Ya, ya... me lo merezco. Otra vez no, se lo prometo».`
 ]);
 if(kind==='police-bribe')return pick([
  `Carabineros llega a la farmacia y detiene a ${n} por ofrecer dinero a cambio de un medicamento sin receta. Mientras se lo llevan, alcanza a decir: «Fue un momento de desesperación, químico...».`,
  `Dos carabineros entran por la puerta y se llevan a ${n} para tomarle declaración. «No debí ofrecerle plata, perdone», murmura antes de subir al furgón.`
 ]);
 return pick([
  `Carabineros llega a la farmacia y se lleva a ${n} para tomarle declaración. Desde la puerta alcanza a decir: «Fue una locura, químico... nunca más».`,
  `Una patrulla de Carabineros se detiene frente al local. ${n} no ofrece resistencia: «Ya po, no hay para qué ponerse así. Me equivoqué, y feo».`,
  `Dos carabineros toman declaración en el mesón y se llevan a ${n}. «Perdóneme, químico. Usted solo hacía su pega», dice antes de salir.`
 ]);
}
function queueCorrectedPrescription(p,reason,fieldReasons){
 if(!fieldReasons.includes(reason)||!lookupPrescriber(p).registered)return;
 game.correctedPrescriptionQueue.push({due:game.day+1,patient:{...p},...(reason==='rx-registry'?{quote:'Hola, volví. El doctor corrigió el número de registro y aquí está la receta corregida. ¿Ahora sí?'}:{})});
}
function addCorrectedPrescriptionVisits(){
 const queued=game.correctedPrescriptionQueue;
 const ready=queued.filter(entry=>entry.due<=game.day);
 game.correctedPrescriptionQueue=queued.filter(entry=>entry.due>game.day);
 const visitors=ready.map(({patient,prescriber=patient.prescriber,quote,keep},i)=>{
  if(keep)return {...patient,kind:'correctedPrescription',done:false,gaveId:true,noDocument:false,idUndercover:false,callStatus:null,callResponder:null,callRejected:false,callAttempts:0,doctorVerified:false,identityScan:null,qrValidation:null,qrReported:false,issue:'El paciente regresó por su medicamento, que no se pudo entregar por una falla de la farmacia.',quote};
  const foreign=usesForeignPrescriptionId(patient);
  return {...patient,kind:'correctedPrescription',folio:String(800000+game.day*100+i),
   prescriber,prescriberRut:DOCTOR_REGISTRY[prescriber].rut,signature:DOCTOR_REGISTRY[prescriber].signature,
   prescriberRegistered:true,claimedTitle:undefined,rxDate:dateOf(game.day),
   rxRut:foreign?patient.documentNumber:patient.rut,rxForeignLabel:foreign,
   rxType:DRUGS[patient.drug]?.kind==='CHEQUE'?'CHEQUE':patient.rxType,rxReg:undefined,
   done:false,noDocument:false,gaveId:true,idUndercover:false,callStatus:null,callResponder:null,callRejected:false,
   callAttempts:0,doctorVerified:false,identityScan:null,qrValidation:null,qrReported:false,
   issue:'El paciente regresó con la receta corregida.',
   quote:quote||'Hola, volví con el temita solucionado. Aquí está la receta corregida. ¿La puede revisar?'};
 });
 game.patients.splice(Math.min(2,game.patients.length),0,...visitors);
}

// ===== Vecinos recurrentes y dilema de la receta vencida por poco (1.9.222) =====
// Tres vecinos con historia escrita vuelven varias veces y un puñado de pacientes comunes te "recuerdan":
// su trato depende de cómo los atendiste. Además, de vez en cuando llega alguien con la receta vencida por 1–3 días.
const NEIGHBOR_START_DAY=10,NEIGHBOR_GAP=4,NEIGHBOR_MEMORY_MAX=4;
const NEIGHBOR_STORIES=[
 {id:'hortensia',cat:603,drug:'losartan',startDay:10,
  v1:{kind:'correct',quote:'Buenas tardes, joven. Vengo por mi losartán. Disculpe que me demore: mi esposo me espera en el auto y no puede quedarse solo mucho rato.'},
  v2:{kind:'expired',extra:2,quote:'Joven, me da mucha vergüenza... mi receta venció hace dos días. Mi esposo se descompensó y pasé la semana entera en el hospital. No me puedo quedar sin mi pastilla de la presión.'},
  v3strict:{kind:'correct',quote:'Buenas tardes, joven. Aquí traigo la receta nueva. Reconozco que el otro día me dio pena, pero las reglas son las reglas. Mi esposo le manda saludos.'},
  v3favor:{kind:'expired',extra:5,quote:'Joven, usted fue tan amable la otra vez... Fíjese que se me pasó de nuevo la receta, son cinco días esta vez. ¿Me podría hacer otro favorcito?'},
  afterReturn:'Está bien, joven... voy al consultorio a renovarla. Dios lo bendiga igual.',
  afterDispense:'Gracias, hijito. Dios se lo pague, no sabe lo que significa para nosotros.',
  endStrict:'Doña Hortensia te dejó un pan amasado y una notita: «Gracias por tratarnos con respeto». Te alegra el día.',
  endFavorReturn:'Doña Hortensia se fue enojada. «Antes sí me ayudaba», murmuró. Dejó de venir a la farmacia.',
  endFavorDispense:'Doña Hortensia se llevó su medicamento una vez más. Ya sabes que no será la última vez que te lo pida.'},
 {id:'solomeo',cat:602,drug:'metformin',startDay:16,
  v1:{kind:'correct',quote:'Buenas, joven. Vengo por mi metformina. Mi nieto siempre me la retira, pero hoy le tocó examen y vine yo, aunque me cuesta caminar.'},
  v2:{kind:'expired',extra:1,quote:'Se me pasó un día no más, joven. Mi nieto me había puesto una alarma en el teléfono, pero yo no sé usar esas cosas. ¿Me la podría dar igual, por esta vez?'},
  v3strict:{kind:'correct',quote:'Mi nieto me trajo la receta nueva y me retó por lo de la fecha. Dice que le pida disculpas por hacerlo pasar un mal rato, joven.'},
  v3favor:{kind:'correct',quote:'Aquí está la receta nueva, joven. Mi nieto dijo que no quería que usted tuviera problemas por mi culpa.'},
  afterReturn:'Tiene razón, joven. Mi nieto me lo va a corregir esta semana. Disculpe la molestia.',
  afterDispense:'Muy amable, joven. Mi nieto dice que uno no debe pedir estas cosas, pero uno se complica.',
  endStrict:'Don Solomeo te mandó una tarjeta dibujada por su nieto con la farmacia y un corazón. Se nota el cariño.',
  endFavorReturn:'',
  endFavorDispense:'Don Solomeo ya trajo la receta al día, y su nieto pasó a dejarte un chocolate «por la paciencia».'},
 {id:'berta',cat:612,drug:'clonazepam05',startDay:22,
  v1:{kind:'controlled',quote:'Buenas noches... o tardes, perdone. Trabajo de turno y ya no sé a qué hora vivo. Aquí está mi receta y mi carnet.'},
  v2:{kind:'expired',extra:3,quote:'Químico, mi receta venció hace tres días. Me quedé sin pastillas ayer y no dormí nada. Sé que no debería, pero ¿no puede haber una excepción?'},
  v3strict:{kind:'controlled',quote:'Vengo con la receta nueva. Fue una noche horrible, pero entiendo por qué no podía dármelo. Gracias por no hacerme un problema peor.'},
  v3favor:{kind:'controlled',quote:'Gracias por lo del otro día. No puedo seguir así: aquí está la receta al día, de verdad.'},
  afterReturn:'Está bien... voy a pedir hora hoy mismo. Pero que sepa que no es fácil.',
  afterDispense:'Gracias. De verdad, no sabe cuánto lo necesitaba. No volverá a pasar.',
  endStrict:'Berta te dejó un café de máquina y dijo: «No me gustó, pero tenía razón». Algo de eso te quedó en el pecho.',
  endFavorReturn:'',
  endFavorDispense:'Berta nunca más vino a la farmacia. Ojalá esté bien.'}
];
const NEIGHBOR_MEMORY_GOOD=['Vengo por lo mismo de siempre. La otra vez me atendió rapidito, se lo agradezco.','Hola de nuevo, químico. Mi vecino me dijo que aquí atienden bien y yo le di la razón.','Buenas tardes. Vuelvo porque la vez pasada todo salió ordenado.','Qué bueno que esté usted. Con usted uno sabe que le explican bien.','Aquí estoy otra vez. Me acuerdo de lo amable que fue la última vez.','Vengo con mi receta nueva. Me gusta que revise con calma, da confianza.','Hola, químico. Le conté a mi señora de la atención y quiso que viniera yo de nuevo.','Buenas, vuelvo a lo mío. Qué bueno que siga igual de prolijo.'];
const NEIGHBOR_MEMORY_BAD=['Hola... la última vez me hizo perder el viaje. Ojalá hoy no pase lo mismo.','Vuelvo, aunque la otra vez no salió bien. Espero que hoy sí.','Buenas. Me fui molesto la vez pasada, pero necesito mi tratamiento.','Aquí estoy de nuevo. Prefiero que me atienda con más calma esta vez, por favor.','Hola, químico. La otra vez me sentí maltratado. Ojalá hoy sea distinto.','Vengo porque no me queda otra farmacia cerca, nada más.'];
const MORAL_EXPIRED_LINES=['Mi receta venció hace dos días, pero me dieron la hora tarde en el consultorio. ¿No hay nada que se pueda hacer?','Se me pasó un día nomás. El doctor dijo que seguía válida, yo le creí.','Es mi tratamiento de todos los meses, jamás me había pasado. ¿Me lo puede dar esta vez?','Mi hijo se enfermó y se me olvidó renovarla. Llevo tres días sin tomar nada.','Venció ayer, joven. Si me hace volver al consultorio, pierdo el día de pega.','Perdone, me equivoqué de fecha. No quiero quedarme sin mi medicamento, tengo hartos dolores.','La receta está vencida por muy poco. ¿No podemos conversar algo?','Estuve hospitalizado y no pude venir a tiempo. Aquí está, vencida por dos días.','Tengo que viajar mañana y no alcanzo a renovarla. ¿Me puede ayudar por esta vez?','Siempre me atienden con esta receta, y siempre me la dieron. ¿Qué cambió ahora?'];
function neighborReserved(){const s=new Set(NEIGHBOR_STORIES.map(x=>x.cat));if(game?.neighbors)for(const k in game.neighbors){if(Number.isInteger(game.neighbors[k].cat))s.add(game.neighbors[k].cat)}return s}
function neighborStore(){return game.neighbors||(game.neighbors={})}
function neighborDue(){
 if(!game||game.tutorial||game.mfTutorial||game.day<NEIGHBOR_START_DAY)return null;
 if(game.force?.neighbor){const id=game.force.neighbor;game.force.neighbor=null;return id}
 const nbs=neighborStore();
 // Historias escritas: arrancan en su día y vuelven cada NEIGHBOR_GAP días hasta completar 3 visitas.
 for(const st of NEIGHBOR_STORIES){
  const nb=nbs[st.id];
  if(!nb&&game.day>=st.startDay&&Math.random()<0.5)return st.id;
  if(nb&&!nb.done&&nb.visits<3&&game.day-nb.lastDay>=NEIGHBOR_GAP&&Math.random()<0.6)return st.id;
 }
 // Vecinos comunes que te recuerdan.
 const mem=Object.values(nbs).filter(n=>n.kind==='memory'&&!n.done&&game.day-n.lastDay>=NEIGHBOR_GAP+1);
 if(mem.length&&Math.random()<0.3)return mem[Math.floor(Math.random()*mem.length)].id;
 return null;
}
function neighborStoryOf(id){return NEIGHBOR_STORIES.find(x=>x.id===id)}
function neighborPlan(nb){
 const st=neighborStoryOf(nb.id);
 if(st){
  if(nb.visits===0)return {...st.v1,story:st};
  if(nb.visits===1)return {...st.v2,story:st,moral:true};
  return {...(nb.flag==='favor'?st.v3favor:st.v3strict),story:st,final:true};
 }
 const last=nb.outcomes[nb.outcomes.length-1];
 const pool=last==='bad'?NEIGHBOR_MEMORY_BAD:NEIGHBOR_MEMORY_GOOD;
 return {kind:'correct',quote:pool[Math.floor(Math.random()*pool.length)],memory:true};
}
function makeNeighborVisit(id,i=0){
 const nbs=neighborStore();let nb=nbs[id];const st=neighborStoryOf(id);
 if(!nb){if(!st)return null;nb=nbs[id]={id,kind:'story',cat:st.cat,drug:st.drug,visits:0,outcomes:[],lastDay:0,done:false,seed:7000+st.cat}}
 const plan=neighborPlan(nb);
 const rec=CAST600[nb.cat];if(!rec)return null;
 let p=null;
 for(let k=0;k<30;k++){p=makePatient(plan.kind,80+game.day+i+k);if(p.nationalityCode==='CL'||true)break}
 for(const key of ['idCatalogId','variantImpostor','appearanceStyle','extraPortraitId','catalogId','portraitModel','idPortraitModel','registeredBirthDate','docAuthenticity','idIssued','idExpires','confirmedIdSex','idSex','documentNumber'])delete p[key];
 p.portraitSeed=nb.seed;p.idDateSystem=0;
 applyCatalogIdentity(p,rec);
 if(nb.rut){p.rut=nb.rut}else nb.rut=p.rut;
 p.rxRut=p.rut;p.rxPatientName=undefined;
 if(DRUGS[nb.drug]){p.drug=nb.drug;p.rxType=DRUGS[nb.drug].kind==='CHEQUE'?'CHEQUE':DRUGS[nb.drug].kind==='RETENIDA'?'RETENIDA':'SIMPLE'}
 initializeIdentityDocument(p,game.day);
 p.registeredBirthDate=p.birthDate;
 if(plan.kind==='expired')p.rxDate=rxExpiredDate(rxValidityMonths({drug:p.drug}),plan.extra||2);
 Object.assign(p,{neighborId:id,neighborVisit:nb.visits+1,neighborPlan:plan.moral?'moral':plan.final?'final':plan.memory?'memory':'intro',gaveId:true,noDocument:false,idUndercover:false,done:false,
  callStatus:null,callResponder:null,callRejected:false,callAttempts:0,identityScan:null,qrValidation:null,qrReported:false,quote:plan.quote,
  issue:plan.kind==='expired'?'Receta vencida por pocos días; el paciente tiene un motivo comprensible.':'Vecino conocido de la farmacia; documentos en regla.'});
 if(plan.kind==='correct'||plan.kind==='controlled')p.issue='Vecino conocido de la farmacia; documentos en regla.';
 return p;
}
function neighborOutcomeLine(p,decision,correct){
 if(!p?.neighborId)return null;
 const st=neighborStoryOf(p.neighborId);
 if(st&&p.neighborPlan==='moral')return decision==='dispense'?st.afterDispense:st.afterReturn;
 return null;
}
function neighborAfter(p,decision,correct){
 if(!p?.neighborId||game.tutorial)return;
 const nb=neighborStore()[p.neighborId];if(!nb)return;
 const st=neighborStoryOf(p.neighborId);
 nb.visits++;nb.lastDay=game.day;nb.outcomes.push(correct?'good':'bad');
 if(p.neighborPlan==='moral'){
  if(decision==='return'&&correct){nb.flag='strict';changeMood('qf',-2,'Le negaste el medicamento a un vecino que lo necesitaba')}
  else if(decision==='dispense'){nb.flag='favor'}
  else nb.flag=nb.flag||'strict';
 }
 if(st&&p.neighborPlan==='final'){
  nb.done=true;
  let msg='';
  if(nb.flag==='strict'&&correct){msg=st.endStrict;changeMood('qf',4,'Un vecino agradecido reconoció tu trato');game.cash+=3000}
  else if(nb.flag==='favor'&&decision==='return'&&correct)msg=st.endFavorReturn;
  else if(nb.flag==='favor')msg=st.endFavorDispense;
  if(msg){addNotice('neighbor-'+nb.id,'NOTICIAS DEL BARRIO',msg,'sistema');toast(msg)}
 }
 if(nb.kind==='memory'&&nb.visits>=4&&!nb.done){nb.done=true;if(nb.outcomes.every(o=>o==='good')){game.cash+=2000;changeMood('qf',2,'Un vecino de siempre te dejó una propina');const m='Un vecino de siempre te dejó $2.000 de propina «por la buena atención».';addNotice('neighbor-'+nb.id,'NOTICIAS DEL BARRIO',m,'sistema');toast(m)}}
}
// Un paciente común atendido sin errores a veces se vuelve vecino de confianza y regresa más adelante.
function neighborEnroll(p,decision,correct){
 if(game.tutorial||game.day<8||p.neighborId||!correct||decision!=='dispense'||p.kind!=='correct'||!Number.isInteger(p.catalogId))return;
 const nbs=neighborStore();
 if(Object.values(nbs).filter(n=>n.kind==='memory'&&!n.done).length>=NEIGHBOR_MEMORY_MAX)return;
 if(Math.random()>=0.15)return;
 const id='mem'+p.catalogId;if(nbs[id])return;
 if(!DRUGS[p.drug]||DRUGS[p.drug].kind!=='SIMPLE')return;
 nbs[id]={id,kind:'memory',cat:p.catalogId,drug:p.drug,visits:1,outcomes:['good'],lastDay:game.day,done:false,seed:p.portraitSeed,rut:p.rut};
}
// Dilema moral recurrente: alguien con la receta vencida por 1–3 días.
function makeMoralExpired(i=0){
 const extra=1+Math.floor(Math.random()*3);
 const p=makePatient('expired',90+game.day+i);
 p.rxDate=rxExpiredDate(rxValidityMonths({drug:p.drug}),extra);
 p.moral=true;p.quote=MORAL_EXPIRED_LINES[Math.floor(Math.random()*MORAL_EXPIRED_LINES.length)];
 p.issue=`Receta vencida por ${extra} día${extra>1?'s':''}; el motivo es comprensible, pero igual no puede dispensarse.`;
 return p;
}

// Portadas de eventos: agrega aquí el id del evento cuando exista assets/eventos/<id>.webp
const EVENT_IMAGES=['gripe','cronicos','temporal','retiro','alerta','calor','paro','corteluz','finmes','escolar','feriado','renovacion','estudiantes','robo','club'];
// ===== Eventos del barrio (1.9.222) =====
// Algunos días ocurre un suceso que cambia la composición de la fila, las recetas y lo que dicen los pacientes.
const DAY_EVENTS={
 gripe:{title:'BROTE DE GRIPE EN EL BARRIO',memo:'Hay un brote de gripe e infecciones respiratorias. Espere más recetas de antibióticos, antiinflamatorios y medicamentos para el pecho; la fila será más larga.',
  groups:['Antiinfecciosos','Gastrointestinales y respiratorios','Antiinflamatorios y relajantes'],extra:['correct','correct','correct'],
  tails:['Con este brote de gripe el consultorio estaba repleto.','Toda mi familia anda con tos, ojalá me alcance.','Llevo tres noches sin dormir por la tos.','Dicen que este año la gripe viene fuerte.','En el trabajo ya van cuatro enfermos.','Me dieron la receta apenas me vio el doctor, había una fila enorme.']},
 cronicos:{title:'OPERATIVO DE CONTROL DEL CESFAM',memo:'El Cesfam hizo un operativo de controles crónicos. Llegarán más pacientes con recetas de presión, diabetes y tiroides, muchos de ellos con receta electrónica.',
  groups:['Cardiovasculares','Endocrinos y metabólicos'],extra:['correct','correct','electronic'],
  tails:['Me tocó control en el Cesfam y me renovaron todo de una vez.','Hicieron un operativo de controles y salimos todos con receta nueva.','Me tomaron la presión y me subieron la dosis.','Aprovechamos de ir a control con mi señora, salimos temprano.','Por fin me dieron hora en el Cesfam, tenía meses esperando.']},
 temporal:{title:'TEMPORAL DE LLUVIA',memo:'Hay un temporal. Muchos pacientes no salen de casa y presentan recetas electrónicas desde el teléfono; los que vienen llegan mojados y apurados.',
  groups:null,extra:['electronic','electronic'],
  tails:['Vengo empapado, con este temporal no se puede salir.','Casi me llevo un paraguas por delante con tanto viento.','Está cayendo el mundo afuera, ojalá no me demore mucho.','Mi receta me llegó al teléfono, no quise salir a la consulta con esta lluvia.','Se cortó la luz en mi cuadra por el temporal.']},
 retiro:{title:'ALERTA SEREMI · CLOTIAZEPAM 10 mg',memo:'La SEREMI detectó una red que imprimió copias idénticas de recetas de clotiazepam 10 mg, con folios, timbres y firmas calcados de talonarios auténticos. No hay forma de distinguirlas a simple vista: por instrucción oficial, TODA receta de clotiazepam 10 mg presentada hoy debe retenerse y notificarse a la SEREMI, aunque parezca perfecta. Además, el teléfono de la farmacia se rompió: se le cayó al químico y hoy no se puede llamar a los médicos ni revisar las notificaciones.',
  groups:null,extra:['controlled','controlled','controlled'],fixed:13,
  tails:['El doctor me la acaba de dar, no sé nada de falsificaciones.','Yo solo vengo por mi remedio, ¿qué es eso de recetas copiadas?','Siempre me han atendido con esta receta, jamás había pasado esto.','Pero si es la misma receta de todos los meses...','Me dijeron que había un problema con el clotiazepam, ¿es cierto?']},
 alerta:{title:'ALERTA SEREMI: RECETAS FALSIFICADAS',memo:'La SEREMI informa que circulan recetas con timbres de médicos inexistentes y RUT de prescriptor alterados. Revise con especial cuidado el prescriptor de cada receta.',
  groups:null,extra:['prescriberMismatch','prescriberTypo','fakeDoctor'],
  tails:['Escuché que andan falsificando recetas por el sector.','Dicen que la SEREMI está revisando todo estos días.','Hoy todo el mundo anda con miedo a las recetas falsas.']},
 calor:{title:'ONDA DE CALOR',minDay:8,memo:'Hay una ola de calor. Esperas más recetas por problemas digestivos, deshidratación e infecciones; también más pacientes que vienen a retirar de apuro antes de que cierren los consultorios.',
  groups:['Gastrointestinales y respiratorios','Antiinfecciosos'],extra:['correct','correct','expired'],
  tails:['Con este calor no se puede ni caminar, ojalá me despache rápido.','Llevo dos días con el estómago malo por el calor.','En el consultorio había una fila enorme con este calor.','Me dio una insolación, el doctor me mandó esto.','Dicen que mañana sube todavía más la temperatura.']},
 paro:{title:'PARO DE LOCOMOCIÓN',minDay:10,memo:'Hay paro de buses. Mucha gente no pudo ir al médico a tiempo y trae recetas viejas, o llegó caminando con la cédula vencida. Revisa bien fechas y cédulas.',
  groups:null,extra:['expired','expired','idExpired'],
  tails:['Hay paro de micros, tuve que venir caminando.','Me quedé sin control porque no pude llegar al consultorio.','Esta receta la tenía guardada, no había cómo ir a renovar.','Llevo dos horas esperando algo que me lleve.','Con el paro se me complicó todo, ojalá me atienda igual.']},
 corteluz:{title:'CORTE DE LUZ EN EL SECTOR',minDay:10,memo:'Hubo un corte de luz en los consultorios del barrio: muchos médicos emitieron recetas a mano y con apuro. Espera más errores de RUT y de datos del prescriptor.',
  groups:null,extra:['typo','different','prescriberTypo'],
  tails:['Se cortó la luz en el consultorio y el doctor escribió a mano.','Me hicieron la receta con linterna, imagínese.','En el centro de salud no funcionaban los computadores.','El doctor estaba apurado, tuvo que escribir todo de memoria.','Dijeron que la luz vuelve en unas horas.']},
 finmes:{title:'FIN DE MES',minDay:12,memo:'Es fin de mes: muchos pacientes crónicos retiran sus tratamientos antes de que se acabe. Llegarán más recetas de salud mental, retenidas y de cheque.',
  groups:['Salud mental','Endocrinos y metabólicos'],extra:['check','controlled','retainedCommon'],
  tails:['Me pagaron hoy, por eso vine a retirar todo.','Siempre vengo a fin de mes, cuando me alcanza.','Me quedan dos pastillas, no podía esperar más.','Tengo que dejar listo el mes antes de que se acabe.','Vengo antes de que se me acabe el tratamiento.']},
 escolar:{title:'CAMPAÑA ESCOLAR DE SALUD',minDay:12,memo:'Hay una campaña de salud en los colegios del sector. Vendrán más apoderados con niños y recetas pediátricas. Recuerda verificar edad, cédula y apoderado de cada menor.',
  groups:['Antiinfecciosos'],extra:['underage','underage','correct'],
  tails:['Salió de la campaña del colegio con esta receta.','Mi hijo se enfermó en el colegio y vengo por esto.','En el colegio hicieron un control y nos mandaron al doctor.','Me llamaron del colegio para venir a buscarlo.','Con las clases a veces se pegan todo entre los niños.']},
 feriado:{title:'FERIADO LARGO',minDay:14,memo:'Se viene un feriado largo y los consultorios cierran varios días. Muchos pacientes quieren reponer tratamientos completos; algunos pedirán más de lo que su receta permite.',
  groups:null,extra:['double','wrongtype','check'],
  tails:['Con el feriado largo quiero dejar todo listo.','Los consultorios van a estar cerrados, por eso vengo ahora.','Voy a viajar y necesito llevar todo el tratamiento.','Antes del feriado quiero dejar el mes cubierto.','Si no lo retiro hoy, me quedo sin hasta el martes.']},
 renovacion:{title:'SEMANA DE RENOVACIÓN DE CÉDULAS',minDay:10,memo:'Hay filas en el Registro Civil por renovación de cédulas. Llegarán pacientes con cédulas vencidas, que vencen hoy o con fotos muy antiguas. Revisa bien cada documento.',
  groups:null,extra:['idExpired','idLastDay','lookAge'],
  tails:['Estoy esperando que me entreguen la cédula nueva.','Me dijeron que mi carnet todavía servía, ¿puede revisarlo?','Mañana por fin voy al Registro Civil a renovarlo.','Con la fila en el Registro Civil, no he podido cambiarlo.','Mi carnet es de hace muchos años, pero soy yo.']},
 estudiantes:{title:'SEMANA DE PRUEBAS EN LA UNIVERSIDAD',minDay:14,memo:'Es semana de pruebas en la universidad del sector. Llegarán más jóvenes con recetas de estimulantes y de cheque; algunos intentarán que se las dispenses sin la receta adecuada.',
  groups:null,extra:['wrongtype','wrongtype','check'],
  tails:['Estoy en semana de pruebas y necesito concentrarme.','Tengo examen mañana y no he dormido nada.','Me lo recomendó un compañero de la U.','Con tanta tarea ya no me alcanza el tiempo.','Siempre me lo venden con cualquier receta, no entiendo.']},
 robo:{title:'ROBO DE TALONARIOS EN EL SECTOR',minDay:16,memo:'Robaron talonarios de una clínica del sector. Pueden aparecer recetas con folios denunciados y cédulas de dudosa autenticidad. Valida folios y fotografías con especial cuidado.',
  groups:null,extra:['stolen','stolen','fakeid'],
  tails:['Escuché que robaron en una clínica por aquí cerca.','Dicen que andan vendiendo recetas por la calle.','Hoy hay mucho miedo por los robos de talonarios.','Me dieron esta receta en la clínica, no sé de qué robo hablan.','Carabineros anda preguntando en las farmacias.']},
 club:{title:'CLUB DEL ADULTO MAYOR',minDay:12,memo:'El club del adulto mayor del barrio hizo su control mensual. Llegarán más vecinos mayores con recetas de presión y dolores articulares; varios con cédulas muy antiguas.',
  groups:['Cardiovasculares','Antiinflamatorios y relajantes'],extra:['correct','correct','lookAge','typo'],
  tails:['Venimos todas del club del adulto mayor, salimos juntas del control.','La enfermera del club nos revisó la presión a todos.','En el club nos tomaron la presión y el azúcar.','Mi vecina me dijo que aquí atienden con paciencia.','Hoy tocó control en el club, ya estoy cansada de tanto esperar.']}
};
function dayEventPool(){
 const ev=DAY_EVENTS[game?.dayEvent];if(!ev||!ev.groups)return null;
 const pool=SIMPLE_IDS.filter(id=>DRUGS[id]&&DRUGS[id].kind==='SIMPLE'&&ev.groups.includes(DRUGS[id].group));
 return pool.length?pool:null;
}
function rollDayEvent(){
 game.dayEvent=null;
 if(game.day<2||game.tutorial)return null;
 if(game.force?.event&&DAY_EVENTS[game.force.event]){const id=game.force.event;game.force.event=null;game.dayEvent=id;game.lastDayEvent=id;return id}
 const fixedId=Object.keys(DAY_EVENTS).find(id=>DAY_EVENTS[id].fixed===game.day);
 if(fixedId){game.dayEvent=fixedId;game.lastDayEvent=fixedId;return fixedId}
 if(Math.random()>=(game.day>=15?0.6:0.45))return null;
 const ids=Object.keys(DAY_EVENTS).filter(id=>id!==game.lastDayEvent&&!DAY_EVENTS[id].fixed&&(DAY_EVENTS[id].minDay||0)<=game.day);
 const id=ids[Math.floor(Math.random()*ids.length)];
 game.dayEvent=id;game.lastDayEvent=id;
 return id;
}
// Día 13: toda receta de clotiazepam 10 mg es una copia perfecta y debe notificarse a la SEREMI.
function applyClotiazepamRecall(){
 let n=0;
 for(const p of game.patients){
  if(p.kind==='controlled'&&n<3&&p.drug!=='clotiazepam10'){p.drug='clotiazepam10';p.quote=patientDialogue(p)}
  if(p.drug==='clotiazepam10'&&!['specialCarlos','tuguelExpired','tuguelFake','rufus','sicolasMuros','chemy'].includes(p.kind)){
   p.eventRecall=true;p.issue='Receta de clotiazepam 10 mg: copia perfecta, debe notificarse a la SEREMI por orden oficial.';
   if(p.kind==='controlled')n++;
  }
 }
}
// Día 13: al químico se le cayó el teléfono de la farmacia; el día 14 llega uno nuevo.
const PHONE_BROKEN_DAY=13;
// Cifunando: sorteo diario; objetivo ≈ 1 aparición cada 100.000 partidas de 14 jornadas (1e-5 / 14). Solo una vez por partida.
// Trébol de 4 hojas: durante 3 jornadas multiplica por 1,5 la probabilidad diaria de los personajes especiales al azar (relativo: los raros siguen raros).
const CLOVER_MULT=1.5,CLOVER_DAYS=3;
function cloverOn(){return Boolean(game&&!game.tutorial&&game.cloverFrom&&game.day>=game.cloverFrom&&game.day<=game.cloverUntil)}
const cloverP=base=>base*(cloverOn()?CLOVER_MULT:1);
// Gordon Degadillo Barriga: 7 visitas, una cada 3 jornadas desde la jornada 14. Receta cheque siempre válida (Dra. Alice Grooming),
// confirmada siempre por teléfono, mismo carnet con la foto de su primera versión y huella siempre coincidente.
const GORDON_VISITS=7,GORDON_START_DAY=14,GORDON_GAP=3,GORDON_SWITCH_AFTER=3;
const GORDON_LINES=[
 'Buenas tardes. Vengo por mi fentermina de 18,75 mg. Aquí está la receta de la doctora Grooming y mi carnet.',
 'Hola de nuevo. La doctora dice que voy bien: sigo con la de 18,75 mg.',
 'Buenas. Ya ve que no me parezco tanto a la foto del carnet... la huella sí es mía, la puede comprobar.',
 'Mi doctora me subió la dosis: ahora la de 37,5 mg. Aquí tiene la receta nueva y mi carnet.',
 'Vengo por la de 37,5 mg. La secretaria de la doctora le confirma la receta, si quiere llamar.',
 'Me dicen que la ropa me queda grande. Mi carnet es el mismo de siempre, y la huella también.',
 'Aquí estoy otra vez, con mi receta y mi carnet. Dígame si hay algún problema.'
];
// Tras la última visita de Gordon, la Dra. Alice Grooming queda detenida: desde la jornada siguiente TODA receta suya se rechaza (para siempre).
const GROOMING_NAME='Dra. Alice Grooming',GROOMING_BAN_P=0.22;
function groomingBanned(){
 const se=game?.specialEvents;
 return Boolean(game&&!game.tutorial&&se&&(se.gordonVisits||0)>=GORDON_VISITS&&game.day>(se.gordonLastDay||0));
}
function ensureGroomingPatient(){
 if(!game||game.tutorial||game.gameOver||!groomingBanned())return;
 if(!['briefing','counter','inspect'].includes(game.scene))return;
 const se=game.specialEvents;
 if(se.groomingRolledDay===game.day)return;
 se.groomingRolledDay=game.day;
 if(Math.random()>=GROOMING_BAN_P)return;
 const p=makePatient('fakeDoctor',70+(game.day%7));
 const info=doctorInfo(GROOMING_NAME);
 Object.assign(p,{groomingBan:true,prescriber:GROOMING_NAME,prescriberRut:info.rut,signature:info.signature,prescriberRegistered:false,
  drug:Math.random()<0.5?'fentermina1875':'fentermina375',rxType:'CHEQUE',qty:1,gaveId:true,noDocument:false,idUndercover:false,
  issue:'Receta de la Dra. Alice Grooming, detenida e inhabilitada: debe rechazarse.',
  quote:'Buenas tardes. Vengo por mi fentermina; la receta es de la doctora Grooming, mi médica de siempre.'});
 initializeIdentityDocument(p,game.day);
 initializeForeignPrescriptionId(p);
 const at=Math.min(game.patients.length,1+Math.floor(Math.random()*Math.max(1,game.patients.length)));
 game.patients.splice(at,0,p);
 save();
}
function gordonDue(){
 if(!game||game.tutorial||game.gameOver)return false;
 const se=game.specialEvents||(game.specialEvents={}),n=se.gordonVisits||0;
 if(n>=GORDON_VISITS)return false;
 if(game.force?.gordon)return true;
 if(game.day<GORDON_START_DAY)return false;
 return n===0||game.day-(se.gordonLastDay||0)>=GORDON_GAP;
}
const CIFUNANDO_DAILY_CHANCE=0.00001/14;
const PUDU_CARD='Carta Bolsillomón: Pudú Brasa',PUDU_EVENT='pago-bolsillomon';
const OPTIMUS_PAN='Optimus Pan',OPTIMUS_EVENT='regalo-cabos',OPTIMUS_RUMOR_PRICE=500000;
function phoneBroken(){return Boolean(game&&!game.tutorial&&(game.day===PHONE_BROKEN_DAY||game.repairs?.phone))}
function prepareDay(){
 if(activateDaySevenEnding()||activateTragedyEnding())return;
 const standard=game.day===1?['correct','carvedilol','correct','typo','controlled']:
 game.day===2?['different','electronic','check']:
 game.day===3?['stolen','expired','controlled']:
 game.day===4?['controlled','wrongtype','double','check','retainedCommon']:
 game.day===5?['rufus','check','retainedCommon','correct']:
 game.day===6?['controlled','retainedCommon','different','prescriberTypo']:
 game.day===8?['fakeid','controlled','retainedCommon','prescriberMismatch']:
 ['controlled','wrongtype','double','check','retainedCommon'];
 const types=[...standard];
 // Fila larga: desde la jornada 9 llegan entre 10 y 14 pacientes comunes.
 if(!game.tutorial&&game.day>=9){const goal=10+Math.floor(Math.random()*5),fill=['correct','controlled','check','retainedCommon','correct','electronic','typo','different','expired','wrongtype'];while(types.length<goal)types.push(fill[Math.floor(Math.random()*fill.length)])}
 // Genuine identities with visual changes: hair, outfit or years since the original photograph.
 if(game.day>=3&&Math.random()<0.20){
  const changing=['lookHair','lookClothes','lookAge'];
  types.splice(Math.min(types.length,1+Math.floor(Math.random()*types.length)),0,changing[Math.floor(Math.random()*changing.length)]);
 }
 if(game.day>8&&Math.random()<0.25)types.splice(1,0,'fakeid');
 // Cortina trabada: solo viene la mitad de los pacientes comunes (los personajes especiales sí llegan).
 const shutterStuck=Boolean(game.repairs?.shutter&&!game.tutorial);

 game.specialEvents=game.specialEvents||{nomehWeiSeen:false,clubNocturnoSeen:false};
 // One-time NPCs. 1% per day until the guaranteed final day; no repeat afterward.
 if(!game.specialEvents.nomehWeiSeen&&game.day<=4&&(game.day===4||Math.random()<cloverP(0.01))){types.push('chinese');game.specialEvents.nomehWeiSeen=true;}
 if(!game.specialEvents.clubNocturnoSeen&&game.day<=6&&(game.day===6||Math.random()<cloverP(0.01))){types.push('clubNocturno');game.specialEvents.clubNocturnoSeen=true;}
 if(game.day>=4&&Math.random()<cloverP(0.014))types.push('giftPaper');
 if(game.day===10&&!game.specialEvents.taroteraSeen){types.push('tarotera');game.specialEvents.taroteraSeen=true;}
 // Chemy: una vez por campaña, 12 % diario desde el día 3 y garantizada el día 12. Su receta siempre es válida.
 if(!game.specialEvents.cifunandoSeen&&Math.random()<CIFUNANDO_DAILY_CHANCE){types.splice(Math.floor(Math.random()*(types.length+1)),0,'cifunando');game.specialEvents.cifunandoSeen=true;}
if(game.force&&!game.tutorial){
  if(game.force.cifunando){if(!types.includes('cifunando'))types.splice(Math.min(1,types.length),0,'cifunando');game.specialEvents.cifunandoSeen=true;game.force.cifunando=false}
  if(game.force.veniai){if(!types.includes('veniai'))types.splice(Math.min(2,types.length),0,'veniai');game.specialEvents.veniaiSeen=true;game.force.veniai=false}
  if(game.force.carlos){if(!types.includes('specialCarlos'))types.splice(Math.min(2,types.length),0,'specialCarlos');game.force.carlos=false}
 }
 if(!game.specialEvents.chemySeen&&game.day>=3&&(game.day>=12||Math.random()<cloverP(0.12))){types.push('chemy');game.specialEvents.chemySeen=true;}
 if(gordonDue()){types.splice(Math.min(1,types.length),0,'gordon');game.specialEvents.gordonVisits=(game.specialEvents.gordonVisits||0)+1;game.specialEvents.gordonLastDay=game.day;if(game.force)game.force.gordon=false}
 if(!game.tutorial&&game.day>=JORGE_FROM_DAY&&(game.force?.jorge||Math.random()<JORGE_P)){types.splice(Math.min(1,types.length),0,(game.force?.jorge==='fake'||(game.force?.jorge!=='ok'&&Math.random()<JORGE_FAKE_P))?'jorgeFake':'jorgeOk');if(game.force)game.force.jorge=false}
 {const nbId=neighborDue();if(nbId)types.splice(Math.min(2,types.length),0,'neighbor:'+nbId)}
 if(!game.tutorial&&game.day>=12&&Math.random()<(game.day>=15?0.3:0.2))types.splice(Math.min(3,types.length),0,'moralExpired');
 if(game.day===11&&!game.specialEvents.veniaiSeen){types.splice(Math.min(2,types.length),0,'veniai');game.specialEvents.veniaiSeen=true;}
 if(!game.specialEvents.aluminioSeen&&game.day>=2&&(game.day===9||Math.random()<cloverP(0.08))){types.push('aluminio');game.specialEvents.aluminioSeen=true;}
 // Independientes y diarios, desde la primera jornada.
 if(Math.random()<0.05)types.splice(Math.min(2,types.length),0,'fakeDoctor');
 const tmRoll=Math.random();
 const tmTitle=tmRoll<0.015?'Tecnólogo Médico':'Médico Cirujano';
 if(tmRoll<0.03)types.splice(Math.min(3,types.length),0,'tmFraud');
 if(Math.random()<0.03)types.splice(Math.min(4,types.length),0,'podiatristRx');
 if(game.day>=3&&Math.random()<0.035)types.push('underage');
 if(game.day>=3&&Math.random()<0.12)types.push('idExpired');
 if(game.day>=4&&Math.random()<0.065)types.push('idFuture');
 if(game.day>=4&&Math.random()<0.075)types.push('idSexMismatch');
 if(game.day>=2&&Math.random()<0.055)types.push('idLastDay');
 if(game.day%2===0 && Math.random() < cloverP(game.day===14?0.01:0.005))types.push('specialCarlos');
 if(Math.random()<0.10){
  const position=Math.floor(Math.random()*(types.length+1));
  types.splice(position,0,'idBirthDateFraud');
 }
 const evId=rollDayEvent();
 if(game.day===PHONE_BROKEN_DAY+1&&!game.phoneRestoredNotice){game.phoneRestoredNotice=true;addNotice('phone-restored','TELÉFONO NUEVO DISPONIBLE','Compraron un teléfono nuevo para la farmacia. Ya puedes volver a llamar a los médicos y consultar tus notificaciones.','sistema')}
 if(evId){for(const k of DAY_EVENTS[evId].extra)types.splice(Math.min(types.length,1+Math.floor(Math.random()*types.length)),0,k);addNotice('day-event-'+game.day,DAY_EVENTS[evId].title,DAY_EVENTS[evId].memo,'alerta')}
 if(shutterStuck){
  const SPECIAL=['jorgeOk','jorgeFake','specialCarlos','chinese','clubNocturno','tarotera','chemy','cifunando','aluminio','veniai','gordon','sicolasMuros','rufus','minorGuardian','moralExpired'];const isSp=t=>SPECIAL.includes(t)||String(t).startsWith('neighbor:');
  // La mitad se aplica a los pacientes comunes; los especiales de la jornada se suman encima (6 comunes → 3, + 2 especiales = 5).
  const target=Math.max(1,Math.ceil(types.filter(t=>!isSp(t)).length/2));
  while(types.filter(t=>!isSp(t)).length>target){const idx=types.map((t,i)=>isSp(t)?-1:i).filter(i=>i>=0);types.splice(idx[Math.floor(Math.random()*idx.length)],1)}
  addNotice('shutter-'+game.day,'CORTINA TRABADA','Solo pudiste abrir media cortina: hoy llega la mitad de los pacientes comunes (los personajes especiales del día llegan igual). Repárala en casa.','alerta');
 }
 game.patients=types.map((type,i)=>String(type).startsWith('neighbor:')?(makeNeighborVisit(String(type).slice(9),i)||makePatient('correct',i,tmTitle)):type==='moralExpired'?makeMoralExpired(i):type==='jorgeOk'||type==='jorgeFake'?makeJorge(i,tmTitle,type==='jorgeFake'):makePatient(type,i,tmTitle));
 if(game.dayEvent==='retiro')applyClotiazepamRecall();
 insertAbueloIfDue(Math.min(2,game.patients.length));
 if(game.day>=2&&game.day<=6&&!game.donVictorVisitDay&&Math.random()<0.60){
  const position=Math.floor(Math.random()*(game.patients.length+1));
  game.patients.splice(position,0,{kind:'donVictor',name:'Don Invictus',quote:'Me da una moneita, me da cien peso?',noDocument:true,done:false});
  game.donVictorVisitDay=game.day;
 }
 // Cabo Azucarinas y Cabo Carahue: pasan a saludar una sola vez por partida, desde la jornada 7 (8 % por jornada). No traen receta ni dan nada.
 if(game.day>=CARABINEROS_FIRST_DAY&&!game.carabinerosVisits&&Math.random()<CARABINEROS_CHANCE){
  const position=Math.floor(Math.random()*(game.patients.length+1));
  game.patients.splice(position,0,{kind:'carabineros',name:'Cabo Azucarinas y Cabo Carahue',quote:'Buenos días… buenas tardes.',noDocument:true,done:false});
  game.carabinerosVisits=(game.carabinerosVisits||0)+1;
 }
 // Solo las recetas electrónicas ya dispensadas pueden volver con el mismo código.
 // Devolver la copia permite un nuevo intento desde el día siguiente (35% diario).
 game.returnedElectronicPrescriptions=game.returnedElectronicPrescriptions||[];
 for(const entry of game.returnedElectronicPrescriptions){
  if(entry.destroyed||game.day<=entry.lastReturnedDay||Math.random()>=0.35)continue;
  const p={...entry.patient,kind:'electronicRepeat',rxType:'ELECTRÓNICA',qrValidation:null,qrReported:false,
   gaveId:true,noDocument:false,done:false,identityScan:null,issue:'Código electrónico ya dispensado',
   quote:'Hola, traje la receta electrónica otra vez. ¿Puede validar este código?'};
  game.patients.splice(Math.min(2,game.patients.length),0,p);
  entry.lastSeenDay=game.day;
 }
 if(game.day===2&&game.specialEvents.tuguelReturnPending&&!game.specialEvents.tuguelReturnSeen){
   const original=game.specialEvents.tuguelPatient||{};
   const p={...makePatient('tuguelFake',-1),...original,kind:'tuguelFake',issue:'Identificación de fantasía presentada como válida',done:false,gaveId:true,identityScan:null,callStatus:null,quote:'¡Ya po, papito! Ahora sí traje el documento renovado. ¿Estamos listos?',docAuthenticity:'forged-license',idIssued:'16/11/2026',idExpires:'16/11/2034'};
   game.patients.unshift(p);game.specialEvents.tuguelReturnPending=false;game.specialEvents.tuguelReturnSeen=true;
 }

 if(game.pendingChequeRevisit&&game.pendingChequeRevisit.due<=game.day){
  const entry=game.pendingChequeRevisit;
  const p={...entry.patient,kind:entry.corrected?'correctedCheque':'wrongtypeRepeat',
    rxType:entry.corrected?'CHEQUE':'SIMPLE',rxDate:dateOf(game.day),folio:String(6800+game.day*29).padStart(6,'0'),
    issue:entry.corrected?'La receta corregida cumple el formato':'Receta blanca reiterada pese a la advertencia',
    done:false,gaveId:true,callStatus:null,callResponder:null,callRejected:false,callAttempts:0,identityScan:null,quote:entry.corrected?
    'Volví con la receta cheque como me indicaron. ¿Ahora está todo en orden?':
    'Me advirtieron la otra vez, pero traje esta receta blanca nuevamente...'};
  game.patients.splice(Math.min(2,game.patients.length),0,p);
  game.pendingChequeRevisit=null;
  addNotice('retorno-receta-'+game.day,'SEGUIMIENTO SEREMI · PACIENTE CITADO',
    'La persona observada por formato de receta vuelve hoy a la farmacia.', 'seremi');
 }
 if(game.day>=2&&Object.values(game.hidden).some(v=>v>0)&&Math.random()<0.10){
  game.patients.push({kind:'bribe',undercover:Math.random()<0.03,name:variedPatientName('male','Cliente desconocido','bribe'),drug:'clonazepam2',quote:'Necesito clonazepam de 2 mg sin receta. Puedo pagarle algo extra, químico.',face:'male',rut:'',rxRut:'',rxDate:'',folio:'',gaveId:false,portraitSeed:Math.floor(Math.random()*2147483647),idPortraitSeed:0});assignPatientModel(game.patients[game.patients.length-1]);
 }
 addCorrectedPrescriptionVisits();
 addMinorGuardianVisits();
 if(game.day===SIS_UNLOCK_DAY)game.patients.unshift(makePatient('sicolasMuros',-1));
 if(game.day===1&&!game.specialEvents.tuguelDay1Seen){
  game.patients.splice(TUGUEL_FIRST_VISIT_INDEX,0,makePatient('tuguelExpired',-1));
  game.specialEvents.tuguelDay1Seen=true;
 }
 ensureDaySevenPatient();
 ensureTragicPatient();
 ensureGroomingPatient();
 if(groomingBanned())addNotice('grooming-ban','ALERTA SEREMI: RECETAS DE LA DRA. ALICE GROOMING','El paciente Gordon Degadillo Barriga falleció por desnutrición. La Dra. Alice Grooming fue detenida y no puede emitir más recetas. Desde ahora debes RECHAZAR toda receta firmada por ella, siempre.','alerta');
 game.dayStats=newDayStats();game.patientIndex=0;game.patientResult=null;game.patientVerified=false;game.idRequested=false;game.qrChecked=false;game.deliveryDone=false;game.delivery=null;game.boxOpened=false;game.inspectedPacks=[];game.inspectionDone=false;game.inspectionIssue=null;game.inspectionResolutionLocked=false;game.finesToday=0;game.dayIncome=0;game.dayPurchases=0;game.dayCommission=0;game.dayCommissionPaid=0;game.dayBonus=0;game.dayExpenses=0;game.dayPay=false;game.daySummary=null;game.illegalToday=0;
 if(game.day>=18&&game.day<=20)addNotice('interfurry-fin','INTERFURRY: ÚLTIMO DESPACHO','Interfurry avisa que el despacho de la jornada 19 será el último. Después de eso, los pedidos se hacen por MercaFarma.cl.','pedido');
 ensureTrackedStock();
 if(unlocked('mercafarma')){const low=lowStockList();if(low.length)addNotice('stock-low-'+game.day,'STOCK BAJO: HAZ UN PEDIDO',`Se están acabando: ${low.slice(0,6).map(x=>drugName(x.k)+' ('+x.have+')').join(', ')}${low.length>6?' y '+(low.length-6)+' más':''}. En la casa abre TIENDA EN LÍNEA → PEDIDOS y usa «AGREGAR LO QUE FALTA». La caja llega a la jornada siguiente.`,'pedido')}
 if(game.day>=3)addNotice('stolen-3472','ALERTA · TALONARIO ROBADO',STOLEN_FOLIO_ALERT,'alerta');
 if(sisAvailable()){
  const {key,title,body,type}=SIS_UNLOCK_NOTICE;
  addNotice(key,title,body,type);
 }
 if(game.day>=8)addNotice('id-alert','AVISO DE IDENTIFICACIÓN','Se han reportado cédulas sospechosas. Contrasta la fotografía con quien las presenta; puedes devolver o denunciar si hay indicios.','alerta');
 if(game.pendingCorrections.some(x=>x.due<=game.day))addNotice('delivery-'+game.day,'RECTIFICACIÓN DE PEDIDO','Llegó una entrega especial o retiro vinculado a una incidencia anterior. Consulta recepción de pedidos.','pedido');
}

function pickAltLaboratory(i,seed=0){return ((i+seed)%2===0)?'Tulab':'Chicle'}
function wrongDrugVariant(drugId){
 const explicit={
  clonazepam2:'clonazepam05',
  clonazepam05:'clonazepam2',
  clotiazepam10:'clonazepam05',
  losartan:'losartan_100_mg_comprimidos',
  losartan_100_mg_comprimidos:'losartan',
  amlodipino_5_mg_comprimidos:'carvedilol_25_mg_comprimidos',
  metformin:'omeprazol_20_mg_capsulas',
  methylphenidate:'clonazepam05'
 };
 if(explicit[drugId]&&DRUGS[explicit[drugId]])return explicit[drugId];
 const ids=Object.keys(DRUGS).filter(id=>id!==drugId&&!DRUGS[id].exclusive);
 return ids[Math.abs(drugId.length*17)%ids.length]||drugId;
}
function buildDeliveryPackItems(delivery){
 const items=[];
 if(Array.isArray(delivery.lines)){
  const seed=String(delivery.id||'').length%2;
  for(const row of delivery.lines)for(let n=0;n<row.expected;n++)items.push({drug:row.drug,laboratory:pickAltLaboratory(items.length,seed),damaged:false});
  return items;
 }

 const seed=(delivery.id||'').split('').reduce((a,c)=>a+c.charCodeAt(0),0)%7;
 for(let i=0;i<delivery.actual;i++){
  items.push({
   drug:delivery.kind==='wrong'?wrongDrugVariant(delivery.drug):delivery.drug,
   laboratory:pickAltLaboratory(i,seed),
   damaged:delivery.kind==='damaged'&&i===delivery.actual-1
  });
 }
 return items;
}
function withPackItems(delivery){delivery.packItems=buildDeliveryPackItems(delivery);return delivery}
function makeDelivery(){if(game.pendingCorrections.some(x=>x.due<=game.day)){
   const r=game.pendingCorrections.find(x=>x.due<=game.day);
   return withPackItems({id:'C-'+r.id,regular:false,name:r.mode==='pickup'?'Retiro de excedentes':'Pedido rectificatorio',drug:r.drug,expected:r.amount,actual:r.amount,kind:r.mode==='pickup'?'pickup':'corrected',laboratory:'Mixto',reported:false,ref:r.id,boxes:r.amount});
 }
 // Desde la jornada 20 Interfurry ya no repone: solo llegan los pedidos hechos en MercaFarma.cl.
 if(unlocked('mercafarma'))return mfNextDelivery();
 if(game.day>=6){
  const essentials=['clonazepam2','clotiazepam10','methylphenidate'];
  const needs=essentials.filter(id=>(game.stock[id]||0)<=4).sort((a,b)=>game.stock[a]-game.stock[b]);
  if(needs.length){const drug=needs[0];return withPackItems({id:'REP-'+String(9000+game.day*17).padStart(6,'0'),regular:true,name:'Abastecimiento programado',drug,expected:7,actual:7,kind:'correct',laboratory:'Mixto',reported:false,boxes:7});}
 }
 if(game.day>=4 && game.day%3===0){
  const ids=['losartan','metformin','clotiazepam10','clonazepam05','amlodipino_5_mg_comprimidos','carvedilol_25_mg_comprimidos','atorvastatina_20_mg_comprimidos','methylphenidate'];
  const i=(game.day*3)%ids.length;
  const group=[ids[i],ids[(i+2)%ids.length],ids[(i+5)%ids.length]];
  const counts=[1,2,3];
  const lines=group.map((drug,j)=>({drug,expected:counts[j]}));
  return withPackItems({id:'GD-'+String(8000+game.day*7).padStart(6,'0'),regular:true,name:'Distribuidora Central Sur',drug:group[0],lines,expected:6,actual:6,kind:'multi',laboratory:'Mixto',reported:false,boxes:6});
 }
 const variants=[{drug:'clonazepam2',expected:3,actual:4,kind:'surplus'}, {drug:'clotiazepam10',expected:3,actual:3,kind:'wrong'}, {drug:'metformin',expected:3,actual:2,kind:'missing'}, {drug:'losartan',expected:4,actual:4,kind:'damaged'}, {drug:'clonazepam05',expected:4,actual:4,kind:'correct'}];
 const v={...variants[(game.day-1)%variants.length]};
 if(game.day>=6&&['correct','missing','damaged'].includes(v.kind)){
  const restockVariety=['amlodipino_5_mg_comprimidos','carvedilol_25_mg_comprimidos','bisoprolol_5_mg_comprimidos','atorvastatina_20_mg_comprimidos','omeprazol_20_mg_capsulas','levotiroxina_50_mcg_comprimidos_mcg','losartan_100_mg_comprimidos','metformin'];
  v.drug=restockVariety[(game.day+Math.floor(game.day/5))%restockVariety.length];
 }
 return withPackItems({id:'GD-'+String(8000+game.day*7).padStart(6,'0'),regular:true,name:'Distribuidora Central Sur',...v,laboratory:'Mixto',reported:false,boxes:v.actual});
}
function receivePlan(d){let good=d.actual,held=0;if(d.kind==='surplus'){good=d.expected;held=d.actual-d.expected}else if(d.kind==='wrong'){good=0;held=d.actual}else if(d.kind==='damaged'){good=Math.max(0,d.actual-1);held=d.actual-good}return {good,held,documented:d.expected,physical:d.actual}}
// Cada regalo es único y puede utilizarse una vez. Precios fijados por el diseñador.
const GIFT_STORE_PRICES={
 [DIRTY_CLOTH]:100,
 'Chocolate artesanal':1000,
 'Cupón farmacia 15%':null,
 'Cupón farmacia 20%':null,
 'Tarjeta publicitaria':0,
 'Papel en chino':67,
 'Tarjeta del club nocturno':0,
 'Tabletón Funa':100,
 'Caramelo 1/4 hora':20,
 'Luca':1000,
 'Bombón de licor':150,
 'Carta Tarot':10000,
 'Bagoncito':5000,
 'Carta Bolsillomón: Pudú Brasa':2000000,
 [OPTIMUS_PAN]:5000,
 'Trébol de 4 hojas':3000
};
const GIFT_CATALOG=[
 {label:'Chocolate artesanal',category:'Dulce',effect:'QF +12 / Charlitos +15',price:1000},
 {label:'Tabletón Funa',category:'Dulce',effect:'QF +8 / Charlitos +10',price:100},
 {label:'Caramelo 1/4 hora',category:'Dulce',effect:'QF +4 / Charlitos +5',price:20},
 {label:'Bombón de licor',category:'Dulce para adultos',effect:'QF +10; no apto para regalar a Charlitos',price:150},
 {label:'Luca',category:'Dinero',effect:'Canjear por $1.000 de efectivo',price:1000},
 {label:'Cupón farmacia 15%',category:'Cupón',effect:'15% descuento en tratamiento',price:null},
 {label:'Cupón farmacia 20%',category:'Cupón',effect:'20% descuento en tratamiento',price:null},
 {label:'Tarjeta publicitaria',category:'Papel',effect:'Coleccionable',price:0},
 {label:'Papel en chino',category:'Papel',effect:'Coleccionable',price:67},
 {label:'Tarjeta del club nocturno',category:'Papel',effect:'Coleccionable',price:0},
 {label:'Bagoncito',category:'Dulce',effect:'QF +20 / Charlitos +20',price:5000},
 {label:'Carta Tarot',category:'Carta',effect:'Coleccionable; no tiene función en el juego',price:10000},
 {label:'Carta Bolsillomón: Pudú Brasa',category:'Carta',effect:'Coleccionable muy cotizada; se vende por $2.000.000',price:2000000},
 {label:'Optimus Pan',category:'Electrodoméstico',effect:'Transformer ya transformado, edición especial. Dicen que vale $500.000; su precio real de venta es $5.000',price:5000}
];
function giftKey(g){return g.item==='Cupón farmacia'?`Cupón farmacia ${g.pct||15}%`:g.item}
function giftSalePrice(g){return GIFT_STORE_PRICES[giftKey(g)]??null}
function isSweet(g){return !!g&&['Chocolate artesanal','Tabletón Funa','Caramelo 1/4 hora','Bombón de licor','Bagoncito'].includes(g.item)}
function canGiftCarlitos(g){return isSweet(g)&&g.item!=='Bombón de licor'}
function moodFromSweet(g,recipient){const boosts={
 'Chocolate artesanal':{qf:12,carlitos:15},
 'Tabletón Funa':{qf:8,carlitos:10},
 'Caramelo 1/4 hora':{qf:4,carlitos:5},
 'Bombón de licor':{qf:10,carlitos:0},
 'Bagoncito':{qf:20,carlitos:20}
};return boosts[g.item]?.[recipient]||0}
// Visita única del abuelo de la bufanda naranja: aparece cuando el ánimo del QF o de Charlitos baja de 60.
function insertAbueloIfDue(position){
 if(!game||!game.abueloDue||game.tutorial||!Array.isArray(game.patients))return;
 if(position===undefined){
  if(game.scene!=='counter')return;
  position=Math.min(game.patients.length,game.patientIndex+1);
 }
 game.patients.splice(position,0,makePatient('abuelo',-1));
 game.abueloDue=false;
}
const MOOD_GRACE_DAYS=10,MOOD_GRACE_FACTOR=0.6;
function changeMood(whose,delta,reason){
 const prop=whose==='carlitos'?'moodCarlitos':'moodQf';
 const before=Math.max(0,Math.min(100,Number(game[prop])||0));
 if(delta<0&&!game.tutorial&&game.day<=MOOD_GRACE_DAYS)delta=Math.round(delta*MOOD_GRACE_FACTOR*10)/10||delta; // primeras jornadas: pérdidas de ánimo más suaves
 game[prop]=Math.max(0,Math.min(100,before+delta));
 if(game[prop]<=0&&!game.tutorial&&!game.gameOver&&!game.pendingMoodEnd)game.pendingMoodEnd=whose==='carlitos'?'carlitos':'qf';
 if(delta<0&&!game.tutorial&&game[prop]<60){game.specialEvents=game.specialEvents||{};if(!game.specialEvents.abueloSeen){game.specialEvents.abueloSeen=true;game.abueloDue=true;insertAbueloIfDue();}}
 if(delta<0&&before>=30&&game[prop]<30&&game[prop]>0&&!game.tutorial)game.moodAlertPending=whose;
 if(delta!==0&&!game.tutorial){ui.hudDeltas=ui.hudDeltas||[];ui.hudDeltas.push({who:whose,d:game[prop]-before})}
 if(delta!==0){game.moodNotes=game.moodNotes||[];game.moodNotes.unshift({day:game.day,who:whose,delta:game[prop]-before,reason});if(game.moodNotes.length>60)game.moodNotes.length=60}
}
function moodBar(label,value,key='qf',small=false){
 const n=Math.max(0,Math.min(100,Math.round(value||0))),kind=n<=25?'critical':n<=49?'low':n<=74?'mid':'high';
 const faceKey=key==='qf'?'qf':key==='carlitos'?'charlitos':'',faceLvl=n>60?'bien':n>=30?'medio':'mal';
 const face=faceKey?`<img class="mood-face" alt="" aria-hidden="true" src="assets/ui/face_${faceKey}_${faceLvl}.png"> `:'';
 label=String(label).replace(/^(?:🧑‍⚕️|🧑‍⚕|👦)\s*/u,'');
 return `<div class="mood-track ${small?'mini-mood':''}${n<=25?' crit':''}" data-mood="${key}" aria-label="Ánimo de ${escapeText(label)}: ${n} de 100"><div class="mood-track-head"><span>${face}${escapeText(label)}</span><b>${n}/100</b></div><div class="mood-bar"><span class="mood-fill ${kind}" style="width:${n}%"></span></div></div>`;
}
function useSweet(index,recipient){
 const g=game.gifts?.[index];
 if(!g||g.used||!isSweet(g)){toast('Este objeto no se puede consumir.');return}
 if(recipient==='carlitos'){
  if(game.scene!=='home'){toast('Puedes regalarle un dulce a Charlitos al regresar a casa.');return}
  if(!canGiftCarlitos(g)){toast('Ese bombón contiene licor. No se le puede dar a Charlitos.');return}
 }
 const add=moodFromSweet(g,recipient);
 changeMood(recipient,add,`${recipient==='carlitos'?'Regalo para Charlitos':'Dulce consumido'}: ${g.item}`);
 g.used=true;g.usedBy=recipient==='carlitos'?'Regalado a Charlitos':'Consumido por el QF';g.usedOnDay=game.day;
 record(`${recipient==='carlitos'?'Charlitos recibió':'El QF comió'} ${g.item}. Ánimo +${add}.`);
 if(recipient==='carlitos')game.lastFamilyGift=`Hoy Charlitos recibió ${g.item}. ${game.hospital?.active?'Sonrió desde la cama y lo guardó para después.':'Dijo que era el mejor regalo de toda la semana, aunque el lunes dijo lo mismo.'}`;
 save();ui.modal='gifts';render();toast(`Ánimo de ${recipient==='carlitos'?'Charlitos':'QF'} +${add}`);
}
function sellGift(index){
 const g=game.gifts?.[index];
 if(!g||g.used)return;
 const price=giftSalePrice(g);
 if(!Number.isFinite(price)||price<0){toast('Falta asignar precio de venta a este regalo.');return}
 game.cash+=price;g.used=true;g.usedBy='Vendido';g.usedOnDay=game.day;if(g.item===PUDU_CARD&&price>=2000000)achGrant('rico-por-una-carta');
 record(`Vendiste ${g.item} por ${pesos(price)}.`);save();ui.modal='gifts';render();toast(`Venta registrada: ${pesos(price)}`);
}
function discardGift(index){
 const g=game.gifts?.[index];if(!g||g.used)return;
 g.used=true;g.usedBy='Botado';g.usedOnDay=game.day;
 if(g.item===OPTIMUS_PAN)achGrant('soy-celiaco');
 record(`Botaste ${g.item}.`);
 save();ui.modal='gifts';render();toast(`${g.item} fue descartado.`);
}
function washSchoolCloth(index){
 const gift=game.gifts[index];
 if(!gift||gift.used||gift.item!==DIRTY_CLOTH)return;
 gift.item=CLEAN_CLOTH;
 record('Lavaste la tela de Don Invictus.');
 save();render();toast('La tela quedó limpia.');
}
function availableSchoolCloth(){
 return game.gifts.find(gift=>!gift.used&&gift.item===CLEAN_CLOTH);
}
const ONCE_DAY=5;
const ONCE_GIFT='once-vecinos';
function offerNeighborsOnce(){
 if(!game||game.tutorial||game.day!==ONCE_DAY||game.scene!=='counter'||!game.patientResult||
     game.patientIndex!==game.patients.length-2||game.neighborsOnce||game.pendingGift)return false;
 game.neighborsOnce={choice:null};
 game.pendingGift={item:'Sopaipillas caseras',event:ONCE_GIFT};
 ui.modal='gift-reveal';save();render();
 return true;
}
function chooseNeighborsOnce(choice){
 if(ui.modal!=='gift-reveal'||game.pendingGift?.event!==ONCE_GIFT||
     !game.neighborsOnce||game.neighborsOnce.choice||!['home','share'].includes(choice))return;
 game.neighborsOnce.choice=choice;save();render();
}
function closeNeighborsOnce(){
 if(ui.modal!=='gift-reveal'||game.pendingGift?.event!==ONCE_GIFT||!game.neighborsOnce?.choice)return;
 game.pendingGift=null;ui.modal=null;nextPatient();
}
function giftSprite(g){
 const icon={
 [DIRTY_CLOTH]:'tela-sucia',
 [CLEAN_CLOTH]:'tela-limpia',
 'Chocolate artesanal':'chocolate-artesanal',
 'Tabletón Funa':'tableton-funa',
 'Caramelo 1/4 hora':'caramelo-cuarto-hora',
 'Luca':'luca',
 'Bombón de licor':'bombon-licor',
 'Papel en chino':'papel-chino',
 'Carta Tarot':'carta-tarot',
 'Carta Bolsillomón: Pudú Brasa':'pudu-brasa',
 'Bagoncito':'bagoncito',
 'Tarjeta del club nocturno':'club-nocturno-especial',
 'Tarjeta publicitaria':'tarjeta-publicitaria',
 'Cupón farmacia':'coupon',
 'Sopaipillas caseras':'sopaipillas',
 'Trébol de 4 hojas':'trebol',
 [OPTIMUS_PAN]:'optimus-pan'
 }[g?.item]||'advert';
 return `<img class="gift-sprite" src="${assetUrl('assets/gifts/'+icon+'.png')}" alt="${escapeText(g?.item||'regalo')}" draggable="false">`;
}
function acceptPendingGift(openInventory=false){
 const g=game.pendingGift;
 if(g?.event===ONCE_GIFT)return;
 if(g){game.gifts.push(g);record(`Obsequio guardado: ${g.item}.`);game.pendingGift=null;save();}
 ui.modal=openInventory?'gifts':null;
 render();
}
function declinePendingGift(){
 if(game.pendingGift?.event===ONCE_GIFT||game.pendingGift?.event===PUDU_EVENT)return;
 if(game.pendingGift?.item===OPTIMUS_PAN)achGrant('soy-celiaco');
 if(game.pendingGift){record(`Obsequio no guardado: ${game.pendingGift.item}.`);game.pendingGift=null;save();}
 ui.modal=null;render();
}

function electronicUseRecord(p){
 if(!p||p.rxType!=='ELECTRÓNICA'||!p.folio)return null;
 // El mismo código electrónico debe corresponder también al paciente y medicamento.
 return (game.priorRxUses||[]).find(u=>u.folio===p.folio&&u.drug===p.drug&&u.rut===p.rut&&
  (u.rxType==='ELECTRÓNICA'||p.kind==='double'||p.kind==='electronicRepeat'))||null;
}
function resolveUsedElectronicRecipe(choice){
 const p=game.patients?.[game.patientIndex];
 if(!p||p.done||p.rxType!=='ELECTRÓNICA'||p.qrValidation!=='dispensed'||!['destroy','return'].includes(choice))return;
 const key=`${p.folio}|${p.rut}|${p.drug}`;
 game.returnedElectronicPrescriptions=game.returnedElectronicPrescriptions||[];
 game.destroyedElectronicFolios=game.destroyedElectronicFolios||[];
 let entry=game.returnedElectronicPrescriptions.find(x=>x.key===key);
 if(choice==='destroy'){
  if(entry)entry.destroyed=true;
  if(!game.destroyedElectronicFolios.includes(key))game.destroyedElectronicFolios.push(key);
  record(`Copia de receta electrónica previamente despachada destruida: folio ${p.folio}, ${p.name}.`);
 }else{
  if(!entry){entry={key,patient:{...p},lastReturnedDay:game.day,destroyed:false};game.returnedElectronicPrescriptions.push(entry)}
  else{entry.lastReturnedDay=game.day;entry.patient={...p};}
  record(`Receta electrónica ya despachada devuelta a ${p.name}, folio ${p.folio}. Podría volver desde mañana.`);
 }
 p.qrDisposition=choice;
 p.done=true;
 p.outcomeQuote=electronicAngerDialogue(p,choice);
 game.patientResult={decision:'return',expected:'return',correct:true,p,qrUsedDisposition:choice};
 game.qrChecked=false;
 ui.modal=null;
 save();render();
}
const RETURN_REASONS={
 'id-expired':'Cédula o DNI vencido',
 'id-missing':'El paciente no porta cédula o DNI',
 'id-date':'Fecha de emisión futura o inválida en la cédula o DNI',
 'doctor-rut':'RUT del médico mal escrito',
 'doctor-missing':'Falta un dato obligatorio del prescriptor',
 'patient-rut':'RUT, DNI o datos de identificación no coinciden',
 'foreign-label':'RUT extranjero sin glosa',
 'rx-expired':'Receta vencida',
 'rx-date':'Fecha de emisión futura o inválida en la receta',
 'rx-cheque':'El medicamento exige receta cheque y se presenta receta blanca u otro formato',
 'rx-registry':'El Número de Registro del medicamento no coincide con el del registro',
 'underage':'Paciente menor de 18 años para un medicamento con control de stock',
 'stock':'Stock insuficiente para dispensar',
 'fridge':'Refrigerador descompuesto: no se pueden dispensar medicamentos refrigerados'
};
const RETURN_REASON_GROUPS=[
 ['Identificación',['id-expired','id-missing','id-date']],
 ['Datos del paciente',['patient-rut','foreign-label']],
 ['Prescriptor',['doctor-rut','doctor-missing']],
 ['Fecha y tipo de receta',['rx-expired','rx-date','rx-cheque','rx-registry']],
 ['Edad y stock',['underage','stock','fridge']]
];
function returnReasonLabel(reason){
 if(reason==='id-discrepancy'||reason==='foreign-dni')return RETURN_REASONS['patient-rut'];
 if(reason==='doctor-unverified')return 'No fue posible verificar al prescriptor';
 return RETURN_REASONS[reason];
}
function prescriptionFieldReturnReasons(p,day=game.day){
 const reasons=[];
 if(usesForeignPrescriptionId(p)){
  if(p.rxForeignLabel!==true)reasons.push('foreign-label');
  if(!p.documentNumber||String(p.rxRut)!==String(p.documentNumber))reasons.push('patient-rut');
 }else if(p.guardianVisit!==true&&p.rut!==p.rxRut)reasons.push('patient-rut');
 const prescriberStatus=lookupPrescriber(p).status;
 if(prescriberStatus==='incomplete')reasons.push('doctor-missing');
 if(prescriberStatus==='typo')reasons.push('doctor-rut');
 const issued=parseCalendarDate(p.rxDate);
 if(!issued||issued>parseCalendarDate(dateOf(day)))reasons.push('rx-date');
 if(p.kind==='expired'||rxIsExpired(p,day))reasons.push('rx-expired');
 if(DRUGS[p.drug]?.kind==='CHEQUE'&&!['CHEQUE','ELECTRÓNICA'].includes(p.rxType))reasons.push('rx-cheque');
 if(registryMismatch(p))reasons.push('rx-registry');
 return reasons;
}
function electronicPrescriptionIntegrityIssue(p,day=game.day){
 if(p.rxType!=='ELECTRÓNICA')return '';
 if(isStolenPrescription(p))return 'El folio pertenece al talonario denunciado como robado.';
 const reasons=prescriptionFieldReturnReasons(p,day).filter(r=>r!=='rx-expired');
 if(reasons.includes('patient-rut'))return usesForeignPrescriptionId(p)?'El número de la receta no coincide con el DNI.':'El RUT de la receta no coincide con el de la cédula.';
 if(reasons.length)return RETURN_REASONS[reasons[0]]+'.';
 const prescriberStatus=lookupPrescriber(p).status;
 if(prescriberStatus==='unknown')return 'El prescriptor no figura en el registro.';
 if(prescriberStatus==='mismatch')return 'El RUT no corresponde al prescriptor indicado.';
 if(!validPrescriptionSignature(p))return 'La firma del prescriptor es discordante.';
 return '';
}
function electronicValidationFailed(p){return p?.rxType==='ELECTRÓNICA'&&['fraud','invalid'].includes(p.qrValidation)}
function flagElectronicPrescriptionFraud(p,issue){
 p.qrValidation='fraud';
 p.qrFraudReason=issue;
 p.issue='Receta electrónica falsa. '+issue;
}
function validReturnReasons(p,docStatus,age,fieldReasons){
 if(!validPrescriptionSignature(p)||prescriberIdentityIsFalse(lookupPrescriber(p).status)||p.kind==='rufus'||p.callRejected||electronicValidationFailed(p)||electronicPrescriptionIntegrityIssue(p)||isStolenPrescription(p)||p.kind==='sicolasMuros'||unauthorizedPrescriberCase(p))return [];
 const reasons=[...fieldReasons].filter(r=>!(r==='rx-cheque'&&['wrongtype','wrongtypeRepeat'].includes(p.kind)));
 if(fridgeBlocked(p))reasons.push('fridge');
 if(p.noDocument)reasons.push('id-missing');
 else{
  if(docStatus.status==='expired')reasons.push('id-expired');
  if(docStatus.status==='future'||docStatus.status==='invalid'&&!invalidBirthDate(p))reasons.push('id-date');
  if((sexFieldMismatch(p)||isForgedIdentityCase(p))&&!reasons.includes('patient-rut'))reasons.push('patient-rut');
 }
 if(DRUGS[p.drug]?.stockControl){
  if(age!==null&&age<18)reasons.push('underage');
 }
 if(tracked(p.drug)&&game.stock[p.drug]<(p.qty||1))reasons.push('stock');
 return reasons;
}
// Cantidad de dígitos distintos entre el RUT de la receta y el de la cédula (1–2: error de escritura; 3 o más: intento de engaño).
function rutDigitDiffs(p){
 if(isPaperEvent(p)||p.noDocument||p.kind==='bribe'||p.guardianVisit||p.kind==='minorGuardian')return 0;
 const clean=v=>String(v??'').replace(/\(EXTRANJERO\)/gi,'').replace(/[^0-9kK]/g,'').toUpperCase();
 const rx=clean(prescriptionPatientId(p)),real=clean(usesForeignPrescriptionId(p)?p.documentNumber:p.rut);
 if(!rx||!real)return 0;
 let d=Math.abs(rx.length-real.length);for(let i=0;i<Math.min(rx.length,real.length);i++)if(rx[i]!==real[i])d++;
 return p.kind==='different'&&d>0?Math.max(d,3):d;
}
function rutMismatchIsFraud(p){return rutDigitDiffs(p)>=3}
function isReportablePrescription(p){
 return !isPaperEvent(p)&&p.rxType!=='NINGUNA'&&p.kind!=='bribe'&&!unauthorizedPrescriberCase(p)&&(p.eventRecall===true||p.callRejected===true||electronicValidationFailed(p)||isStolenPrescription(p)||!validPrescriptionSignature(p)||prescriberIdentityIsFalse(lookupPrescriber(p).status)||['wrongtype','wrongtypeRepeat'].includes(p.kind)||rutMismatchIsFraud(p));
}
function finalizePatient(decision,reportCategory=null,returnReason=null){const p=game.patients[game.patientIndex];if(!p||p.done||p.kind==='donVictor'||p.kind==='carabineros')return;
 if(p.jorge&&p.jorgeFake&&decision==='dispense'){game.gameOver=true;game.gameOverReason='clausura-jorge';game.scene='gameover';game.pendingStrike=null;ui.modal=null;game.patients=[];game.patientIndex=0;game.patientResult=null;record(`Día ${game.day}: Jorge Cienfuegos Silva, presidente del Liceo de Químicos Farmacéuticos y Bioquímicos de Chile, clausura la farmacia por despachar una receta falsa. Final de la partida.`);save();render();return}
 if(p.kind==='bribe'&&decision==='dispense')return; // el soborno solo se rechaza o se denuncia: nunca se despacha
 if(!practiceDecisionAllowed(decision,reportCategory,returnReason))return;
 const dates=fictionalIdDates(p);
 const documentedAge=ageFromBirth(dates.birth);
 const registeredAge=ageFromBirth(p.registeredBirthDate);
 const age=documentedAge===null||registeredAge===null?null:Math.min(documentedAge,registeredAge);
 if(p.rxType==='ELECTRÓNICA'&&p.qrValidation==='dispensed'&&decision!=='dispense'){
  ui.modal='qr-used';save();render();return;
 }
 if(decision==='dispense'&&(isPaperEvent(p)||!DRUGS[p.drug]))return;
 // 1.9.222: despachar sin existencias equivale a devolver la receta por falta de stock (con su strike si la receta era válida).
 if(decision==='dispense'&&tracked(p.drug)&&game.stock[p.drug]<(p.qty||1)&&p.kind!=='bribe'){decision='return';returnReason=returnReason||'stock';}
 if(decision==='dispense'&&fridgeBlocked(p)){toast('El refrigerador está descompuesto: hoy no se pueden dispensar medicamentos refrigerados. Devuelve al paciente.');return}
 const foreignIdIssue=foreignPrescriptionIssue(p);
 const electronicIssue=electronicPrescriptionIntegrityIssue(p);
 const sisStatus=isPaperEvent(p)||p.kind==='bribe'?'incomplete':lookupPrescriber(p).status;
 const falsePrescriber=prescriberIdentityIsFalse(sisStatus);
 const stolenFolio=isStolenPrescription(p);
 const docStatus=!isPaperEvent(p)&&p.kind!=='bribe'?idDocumentCheck(p):{status:'valid'};
 const mismatchedSex=sexFieldMismatch(p);
 const fieldReasons=isPaperEvent(p)||p.kind==='bribe'?[]:prescriptionFieldReturnReasons(p);
 const stockControlled=Boolean(DRUGS[p.drug]?.stockControl);
 const noStock=tracked(p.drug)&&game.stock[p.drug]<(p.qty||1);
 const ageIssue=stockControlled&&(age===null||age<18);
 const electronic=p.rxType==='ELECTRÓNICA';
 const alreadyUsed=Boolean(electronicUseRecord(p));
 const outstandingChecks=[];
 if(decision==='dispense'){
  if(noStock)outstandingChecks.push('stock');
  if(ageIssue)outstandingChecks.push(age===null?'id-age-unverified':'underage');
  if(alreadyUsed||p.qrValidation==='dispensed')outstandingChecks.push('rx-duplicate');
  else if(electronic&&(!game.qrChecked||p.qrValidation!=='valid')&&!electronicIssue&&!['invalid','expired'].includes(p.qrValidation))outstandingChecks.push('qr-unchecked');
 }
 let expected=['correct','carvedilol','controlled','missingid','electronic','check','retainedCommon','specialCarlos','chemy','cifunando','veniai','gordon','minorGuardian','idLastDay','lookHair','lookClothes','lookAge','correctedCheque','correctedPrescription'].includes(p.kind)?'dispense':stolenFolio?'seremi':isForgedIdentityCase(p)?'police':['wrongtype','wrongtypeRepeat','sicolasMuros'].includes(p.kind)?'seremi':['chinese','giftPaper','underage','fakeDoctor','different','expired','wrongtype','double','typo','idExpired','idFuture','idSexMismatch','tuguelExpired'].includes(p.kind)?'return':'return';
 let correct=(isPaperEvent(p)&&(decision==='keep-paper'||decision==='return')) || decision===expected || (isForgedIdentityCase(p)&&decision==='police') || (p.kind==='fakeid'&&decision==='return') || (decision==='return' && tracked(p.drug) && game.stock[p.drug]<(p.qty||1)) || (decision==='return'&&fridgeBlocked(p));
 const baseExpected=expected;
 if(p.noDocument){correct=decision==='return';expected='return';}
 if(p.qrValidation==='invalid'||foreignIdIssue){correct=decision==='return';expected='return';}
 if(!isPaperEvent(p)&&p.kind!=='bribe'&&(fieldReasons.includes('rx-expired')||fieldReasons.includes('rx-registry'))&&!reportCategory){correct=decision==='return';expected='return';}
 if(reportCategory)correct=(reportCategory==='police-bribe'&&p.kind==='bribe')||(reportCategory==='police-id'&&isForgedIdentityCase(p))||(reportCategory==='seremi-rx'&&isReportablePrescription(p));
 if((docStatus.status!=='valid'||mismatchedSex) && decision==='dispense')correct=false;
 if((docStatus.status!=='valid'||mismatchedSex) && decision==='return')correct=true;
 if(decision==='return'&&returnReason){
  const reasons=validReturnReasons(p,docStatus,age,fieldReasons);
  if(reasons.length)expected='return';
  correct=reasons.includes(returnReason);
 }
 if(falsePrescriber||!validPrescriptionSignature(p)||p.callRejected||electronicValidationFailed(p)||electronicIssue||p.eventRecall===true){
  expected='seremi';
  correct=decision==='seremi'&&reportCategory==='seremi-rx';
 }
 if(p.kind==='rufus'){
  expected='police';
  correct=decision==='police'&&reportCategory==='police-id';
 }
 if(decision==='retain'&&reportCategory==='retain-unreported'){
  correct=isReportablePrescription(p);
  if(correct)expected='retain';
 }
 if(unauthorizedPrescriberCase(p)){
  expected='police';
  correct=decision==='police'&&reportCategory==='police-illegal-practice';
 }else if(reportCategory==='police-illegal-practice'&&decision==='police'&&isReportablePrescription(p)){
  // 1.9.222: emisor que no existe en ningún registro: la denuncia por ejercicio ilegal se trata como receta falsa y responde el paciente.
  expected='police';correct=true;
 }
 if(['wrongtype','wrongtypeRepeat'].includes(p.kind)&&decision==='return'){correct=false;expected='seremi'}
 if(stolenFolio){
  expected='seremi';
  correct=decision==='seremi'&&reportCategory==='seremi-rx';
 }
 // Devolver por datos de identidad discordantes no depende de que el médico conteste.
 const qrUnchecked=outstandingChecks.includes('qr-unchecked');
 // Receta válida y sin stock: si el paciente se va sin su medicamento, cuenta como strike por mala gestión.
 const cleanRx=baseExpected==='dispense'&&!falsePrescriber&&validPrescriptionSignature(p)&&!p.callRejected&&!electronicValidationFailed(p)&&!stolenFolio&&p.kind!=='rufus'&&p.eventRecall!==true&&!unauthorizedPrescriberCase(p)&&docStatus.status==='valid'&&!mismatchedSex&&!fieldReasons.length&&!ageIssue&&!foreignIdIssue&&!electronicIssue&&!alreadyUsed&&p.qrValidation!=='invalid'&&!qrUnchecked&&!p.noDocument&&!fridgeBlocked(p)&&!isPaperEvent(p)&&p.kind!=='bribe';
 const stockStrike=decision==='return'&&correct&&noStock&&cleanRx&&!game.tutorial&&unlocked('mercafarma');
 if(decision==='dispense'&&(noStock||ageIssue||alreadyUsed||p.qrValidation==='dispensed'||qrUnchecked))correct=false;
 if(p.kind==='tuguelExpired'&&game.day===1){
   if(decision==='return'&&correct){
     game.specialEvents.tuguelReturnPending=true;
     game.specialEvents.tuguelPatient={name:p.name,firstNames:p.firstNames,surnames:p.surnames,rut:p.rut,rxRut:p.rxRut,birthDate:p.birthDate,documentNumber:p.documentNumber,drug:p.drug,rxType:p.rxType,rxDate:p.rxDate,folio:p.folio,prescriber:p.prescriber,prescriberRut:p.prescriberRut,prescriberRegistered:p.prescriberRegistered,signature:p.signature,qty:p.qty,portraitSeed:p.portraitSeed,idPortraitSeed:p.idPortraitSeed,face:p.face,nationalityCode:'CL',portraitModel:p.portraitModel,idPortraitModel:p.idPortraitModel};
   }else game.specialEvents.tuguelReturnPending=false;
 }
 p.done=true;game.patientResult={decision,expected,correct,p};ui.fx=correct?'ok':'bad';neighborAfter(p,decision,correct);neighborEnroll(p,decision,correct);if(p.moral&&decision==='return'&&correct&&!game.tutorial)changeMood('qf',-2,'Rechazaste a alguien que realmente necesitaba su medicamento');
 metaAfterPatient(p,decision,correct,reportCategory);
 if(stockStrike)registerStockStrike(p);
 if(correct&&!game.tutorial&&unlocked('mercafarma')&&!isPaperEvent(p)&&p.kind!=='bribe'&&p.rxType!=='NINGUNA'){
  if(decision==='dispense'&&!noStock)addCommission(commissionFor(p.drug),p);
  else if(decision!=='dispense'&&!stockStrike)addCommission(COMM_OTHER,p);
 }
 if(!game.tutorial&&!isPaperEvent(p)&&p.kind!=='bribe')p.outcomeQuote=outcomeDialogue(p,decision,reportCategory,returnReason,correct);
 if(decision==='dispense'){
  ui.modal=null;
  if(noStock){
   game.patientResult.noStock=true;
   record(`Intento de despacho sin existencias · ${drugName(p.drug)} · folio ${p.folio}.`);
  }
 }
 if(decision==='return'&&p.kind==='underage')queueMinorGuardian(p);
 if(returnReason){
  game.patientResult.returnReason=returnReason;
  if(correct)queueCorrectedPrescription(p,returnReason,fieldReasons);
  // Falla operacional (refrigerador roto): el paciente vuelve al día siguiente con la misma receta, y así hasta que se le despache.
  if(correct&&returnReason==='fridge'&&!game.tutorial)game.correctedPrescriptionQueue.push({due:game.day+1,patient:{...p},keep:true,quote:'Hola, vuelvo por mi '+drugName(p.drug)+'. Me dijo que el refrigerador estaba malo... ¿ya funciona?'});
  record(`Devolución · ${RETURN_REASONS[returnReason]} · ${correct?'motivo válido':'motivo incorrecto'}.`);
 }
 if(decision==='dispense'&&!noStock){
  if(p.tragedy&&TRAGEDIES[p.tragedy]){
   game.tragedyConsequence={key:p.tragedy,due:game.day+1,dispensedDay:game.day,patient:p.name,folio:p.folio,drug:p.drug,qty:p.qty,step:0};
  }
  if(p.storyEvent==='day-seven-false-prescription'){
   game.daySevenConsequence={due:8,dispensedDay:game.day,patient:p.name,folio:p.folio,drug:p.drug,qty:p.qty,creditsShown:false};
  }
  if(DRUGS[p.drug].book){game.stock[p.drug]-=p.qty;game.folios[p.drug]++;game.dispatches.push({day:game.day,drug:p.drug,qty:p.qty,folio:game.folios[p.drug],rxFolio:p.folio,patient:p.name,posted:false});if(p.rxType!=='ELECTRÓNICA')game.retainedArchive.push({day:game.day,drug:p.drug,folio:p.folio,patient:p.name,rxType:p.rxType==='SIMPLE'?'RETENIDA':p.rxType,physical:true});record(`Dispensación controlada: ${drugName(p.drug)}, folio interno ${game.folios[p.drug]}.`);}
  else{if(tracked(p.drug))game.stock[p.drug]=Math.max(0,game.stock[p.drug]-(p.qty||1));game.simpleDispenses.push({day:game.day,drug:p.drug,qty:p.qty,rxFolio:p.folio,patient:p.name});record(`Dispensación sin libro especial: ${drugName(p.drug)}.`);
   if(DRUGS[p.drug].kind==='RETENIDA_COMUN'&&p.rxType!=='ELECTRÓNICA')game.retainedArchive.push({day:game.day,drug:p.drug,folio:p.folio,patient:p.name,rxType:'RETENIDA',physical:true});}
  game.priorRxUses=game.priorRxUses||[];
  if(p.folio&&p.rxType==='ELECTRÓNICA'&&!game.priorRxUses.some(u=>u.folio===p.folio&&u.drug===p.drug&&u.rut===p.rut)){
   game.priorRxUses.push({day:game.day,issuedOn:game.day,folio:p.folio,drug:p.drug,patient:p.name,rut:p.rut,qty:p.qty,rxType:'ELECTRÓNICA',ref:'DESP-'+String(game.day).padStart(2,'0')+'-'+p.folio});
  }
  if(!p.gaveId&&!game.idRequested&&p.idUndercover){game.idWarnings++;game.patientResult.idNotice=true;addNotice('undercover-id-'+p.folio,'ADVERTENCIA · CÉDULA NO SOLICITADA',`El cliente ${p.name} era un fiscalizador encubierto. Quedó una advertencia sin multa ni infracción.`, 'seremi');record('Fiscalizador encubierto: advertencia por no solicitar cédula. Sin multa ni falta acumulada.');}
  if(sisStatus==='unknown'){addProfessionalError({day:game.day,type:'fakeDoctor',level:'leve',desc:`Dispensación con prescriptor inexistente en Registro SIS: ${p.prescriber}. Receta ${p.folio}.`,reported:false});record('Se aceptó una receta cuyo prescriptor no está registrado en la base ficticia SIS.');}
 }
 if(correct&&(decision==='retain'||reportCategory==='seremi-rx')){
  game.retainedArchive.push({day:game.day,drug:p.drug,folio:p.folio,patient:p.name,rxType:p.rxType,
   physical:p.rxType!=='ELECTRÓNICA',evidence:true,notified:reportCategory==='seremi-rx'});
  if(decision==='retain'){
   game.patientResult.retainedWithoutNotice=true;
   record(`Receta sospechosa retenida sin notificar · ${p.name} · folio ${p.folio}.`);
  }
 }
 if(reportCategory==='seremi-rx'&&stolenFolio&&correct){
   const key=`folio-robado-${game.day}-${p.folio}-${p.rut}`;
   const report={day:game.day,patient:p.name,folio:p.folio,reason:'Receta falsificada con folio denunciado como robado',agency:'SEREMI',confirmed:true};
   if(!game.authorityReports.some(x=>x.folio===p.folio&&x.patient===p.name&&x.reason===report.reason))game.authorityReports.push(report);
   const derivation={...report,agency:'POLICÍA',reason:'Derivación SEREMI · folio denunciado como robado'};
   if(!game.policeReports.some(x=>x.folio===p.folio&&x.patient===p.name&&x.reason===derivation.reason)){
      game.policeReports.push(derivation);game.authorityReports.push(derivation);
   }
   game.patientResult.detained=true;
   game.patientResult.notificationReason='Folio robado: aviso automático a SEREMI y derivación policial';
   addNotice(key,'SEREMI · RECETA RETENIDA',`Se retuvo la receta de ${p.name}, folio ${p.folio}, denunciado como robado. Denuncia sanitaria registrada y derivación policial.`,'seremi');
   record(`Retención folio robado ${p.folio}: aviso automático a SEREMI y derivación a policía.`);
   ui.notifyOutcome={kind:'seremi-rx',success:true,agency:'SEREMI',imprisoned:true,
     title:'FOLIO ROBADO · PERSONA DETENIDA',
     description:`SEREMI recibió la denuncia del folio ${p.folio}. Carabineros llega al local y detiene a ${escapeText(p.name)}, que repite sin parar: «Yo no sabía que estaba robado, se lo juro». La jornada continúa.`};
 }
 if(decision==='keep-paper')record('Papel sin valor médico guardado en recuerdos. No se retuvo una receta sanitaria.');
 if(decision==='police'||(decision==='seremi'&&!stolenFolio)){
   const agency=decision==='police'?'POLICÍA':'SEREMI';
   const reason=reportCategory==='police-illegal-practice'?ILLEGAL_PRACTICE_REASON:reportCategory==='seremi-rx'&&electronicValidationFailed(p)?'Receta electrónica falsa confirmada por el verificador':reportCategory==='seremi-rx'&&p.callRejected?'Receta falsa confirmada por llamada':reportCategory==='seremi-rx'&&falsePrescriber?'Receta falsa por datos del prescriptor incongruentes con el registro SIS':reportCategory==='seremi-rx'&&!validPrescriptionSignature(p)?'Receta falsa por firma discordante con el registro SIS':reportCategory==='police-id'?'Cédula aparentemente falsificada':reportCategory==='police-bribe'?'Intento de soborno':'Receta presuntamente falsificada';
   const report={day:game.day,patient:p.name,folio:p.folio||'',reason,agency,confirmed:correct,
     ...(reportCategory==='police-illegal-practice'?{prescriber:prescriberNameOnPrescription(p)}:{})};
   game.authorityReports.push(report);
   if(reportCategory==='seremi-rx'&&electronicValidationFailed(p))p.qrReported=true;
   if(decision==='police')game.policeReports.push(report);
   addNotice(`autoridad-${game.day}-${game.patientIndex}-${decision}`,`AVISO A ${agency}`,`${reason} · ${correct?'Caso sustentado en los antecedentes del juego.':'Denuncia sin antecedentes suficientes; queda como observación.'}`,'seguridad');
   record(`Notificación a ${agency} registrada: ${reason.toLowerCase()}; ${correct?'caso procedente':'sin prueba suficiente'}.`);
   game.patientResult.notificationReason=correct?reason:null;
 }
 if(!correct && !(sisStatus==='unknown'&&decision==='dispense')){
   const detail=foreignIdIssue||p.qrFraudReason||electronicIssue||
   (qrUnchecked?'Se entregó una receta electrónica sin validar su código de barras.':p.issue);
  addProfessionalError({day:game.day,level:decision==='dispense'?'grave':'leve',desc:`Atención irregular: ${p.name} (${detail})`,reported:false,kind:p.kind,slightExpiry:decision==='dispense'&&fieldReasons.includes('rx-expired')&&rxDaysOverdue(p)>0&&rxDaysOverdue(p)<=SLIGHT_EXPIRY_DAYS,reviewReasons:patientReviewReasons(p,expected,reportCategory,returnReason,docStatus,fieldReasons,outstandingChecks),rxFolio:p.folio,drug:p.drug,patient:p.name,rut:p.rut});record(`Incidencia profesional en atención de ${p.name}.`)}
 if(!correct && decision!=='dispense')changeMood('qf',-5,'Decisión incorrecta durante la atención');
 if(correct&&!isPaperEvent(p)){game.successfulAttentions=(Number(game.successfulAttentions)||0)+1;}
 checkAchievements();
 if(p.kind==='cifunando'&&decision==='dispense'){
   game.pendingGift={day:game.day,item:PUDU_CARD,event:PUDU_EVENT,effect:'sin uso',used:false};
   game.patientResult.gift=PUDU_CARD;
   record('Cifunando no pudo pagar y entregó la carta Bolsillomón Pudú Brasa.');
 } else if(isPaperEvent(p) && decision==='keep-paper'){
   const item=p.kind==='abuelo'?'Bagoncito':p.kind==='tarotera'?'Carta Tarot':p.kind==='chinese'?'Papel en chino':p.kind==='clubNocturno'?'Tarjeta del club nocturno':'Tarjeta publicitaria';
   game.pendingGift={day:game.day,item,effect:item==='Bagoncito'?'sweet':'sin uso',used:false};
   game.patientResult.gift=item;
 } else if(!isPaperEvent(p) && decision==='dispense' && !game.patientResult.noStock && patientMood(p)!=='angry' && !['invalid','dispensed','fraud'].includes(p.qrValidation) && Math.random()<Math.max(0.04,Math.min(0.10,0.04+Math.floor((game.successfulAttentions||0)/10)*0.01-Math.min(6,game.infractions||0)*0.01))){
   const pool=[
    {item:'Chocolate artesanal',effect:'sweet'},
    {item:'Tabletón Funa',effect:'sweet'},
    {item:'Caramelo 1/4 hora',effect:'sweet'},
    {item:'Bombón de licor',effect:'sweet'},
    {item:'Luca',effect:'cash'},
    {item:'Cupón farmacia',effect:'coupon',pct:15},
    {item:'Cupón farmacia',effect:'coupon',pct:20},
    {item:'Tarjeta publicitaria',effect:'sin uso'}
   ];
   const gift={...pool[Math.floor(Math.random()*pool.length)],day:game.day,used:false};
   game.pendingGift=gift;
   game.patientResult.gift=gift.item+(gift.pct?` (${gift.pct}%)`:'');
 }
 if(game.tutorial){game.pendingGift=null;delete game.patientResult.gift;ui.modal=null;}
 if(game.pendingGift)ui.modal='gift-reveal';
 save();render();
}
function unpostedBookCount(){return [...(game.dispatches||[]),...(game.receipts||[])].filter(x=>!x.posted&&DRUGS[x.drug]?.book).length}
// El pajarito de la ventana se presenta el día 2 (aunque el Libro esté al día) y avisa del Libro hasta la jornada 5; el día 6 muere y desde entonces nadie lo recuerda.
function bookBirdDue(){
 if(game.tutorial||game.mfTutorial||game.birdDead)return false;
 if(game.day===6)return true;
 if(game.day===2&&!game.birdMet)return true;
 return game.day<6&&unpostedBookCount()>0;
}
function bookWarningHtml(){
 const n=unpostedBookCount(),dead=game.day>=6,intro=game.day===2&&n===0;
 const pend=n>0?`<p>Tienes <b>${n} movimiento${n===1?'':'s'}</b> sin registrar en el Libro de control.</p>`:'';
 const msg=dead
  ?`<p>Esta noche encontraron al pajarito sin vida junto a la ventana. Era quien te recordaba el Libro de control al cerrar.</p><p><b>Desde ahora nadie te lo va a recordar: es responsabilidad tuya.</b> El fiscalizador de SEREMI multa en cada visita los movimientos sin transcribir.</p>${pend}`
  :intro?`<p>Un pajarito se posó en la ventana de la farmacia y te mira con la cabeza ladeada. ¡Pío, pío!</p><p>Parece que se quedó a vivir aquí. <b>Será quien te recuerde el Libro de control al cerrar</b>, mientras esté cerca.</p><p class="small">Los movimientos sin transcribir se multan en cada visita del fiscalizador de SEREMI. Cuídalo.</p>`
  :`<p>¡Pío, pío! El pajarito de la ventana te avisa:</p>${pend}<p>Si el fiscalizador de SEREMI llega, <b>los movimientos sin transcribir se multan en cada visita</b>.</p><p class="small">Registrarlos antes de cerrar también te da el bono de $4.000 cuando corresponde.</p>`;
 const buttons=n>0?btn('IR AL LIBRO','book-warn-go','green')+btn('CERRAR IGUAL','book-warn-close','cream'):btn('CONTINUAR','book-warn-close','green');
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="${dead?'El pajarito murió':intro?'Un pajarito en la ventana':'Libro de control pendiente'}"><div class="modal ins-modal strike-modal">${intro?'':'<div class="strike-icon" aria-hidden="true">⚠</div>'}<img class="bird-img" alt="" src="assets/${dead?'pajarito_muerto':'pajarito_vivo'}.webp"><h2>${dead?'EL PAJARITO MURIÓ':intro?'UN VISITANTE EN LA VENTANA':'LIBRO DE CONTROL PENDIENTE'}</h2>${msg}<div class="btn-row">${buttons}</div></div></div>`;
}
function postMovements(day,kind,rectification=false){let lines=(kind==='dispatch'?game.dispatches:game.receipts).filter(x=>x.day===day&&!x.posted&&DRUGS[x.drug]?.book);
 if(!lines.length)return 0;
 let groups={};for(let line of lines){let key=line.drug;if(!groups[key])groups[key]=[];groups[key].push(line)}
 let rows=0;for(const [drug,entries] of Object.entries(groups)){
  let total=entries.reduce((a,x)=>a+x.qty,0);const fol=entries.filter(x=>x.folio!=null);let first=kind==='dispatch'&&fol.length?fol[0].folio:null;let last=kind==='dispatch'&&fol.length?fol[fol.length-1].folio:null;
  game.bookStock[drug]+=(kind==='dispatch'?-1:1)*total;
  game.ledger.push({day:game.day,originalDay:day,drug,kind,rectification,folio:first===null?(entries.some(x=>x.merma)?'MERMA':'—'):first===last?String(first):`${first}–${last}`,recipes:kind==='dispatch'?entries.filter(x=>!x.merma).length:0,egress:kind==='dispatch'?total:0,ingress:kind==='receipt'?total:0,balance:game.bookStock[drug],ref:entries.map(x=>x.ref||x.rxFolio).join(', ')});
  for(const x of entries)x.posted=true;rows++;
 }
 record(`${rectification?'Rectificación':'Transcripción'} de ${kind==='dispatch'?'despachos':'ingresos'}: ${rows} presentación(es).`);save();return rows;
}
function postHistoricalBacklog(){
 const dated=new Set([...game.dispatches,...game.receipts].filter(x=>!x.posted&&x.day<game.day&&DRUGS[x.drug]?.book).map(x=>x.day));
 let groups=0;for(const day of [...dated].sort((a,b)=>a-b)){groups+=postMovements(day,'receipt',true);groups+=postMovements(day,'dispatch',true)}
 if(groups)record(`Transcritos ${groups} asientos atrasados mediante rectificación trazable.`);
 save();return groups;
}
// Fiscalización por día: día 2 garantizado; día 4 al 50%;
// desde el 5, 10% base + 5 puntos por cada error profesional acumulado.
// Los errores confirmados siguen contando para la probabilidad, pero no se
// vuelven a sancionar como expediente duplicado: cada error posee 'reported'.
function inspectionProbability(day=game.day){
 if(day===2)return 1;
 if(day===4)return 0.5;
 if(day<5)return 0;
 const accumulated=(game.errors||[]).length;
 return Math.min(1,0.10+Math.max(0,accumulated)*0.05);
}
function eligibleInspection(){return Math.random()<inspectionProbability(game.day)}
const REVIEW_RISKS={
 'id-expired':'Una identificación vencida debilita la verificación de quién retira el medicamento y dificulta atribuir el despacho a la persona correcta.',
 'id-missing':'Sin cédula o DNI, no puedes cotejar la identidad de quien retira el medicamento. El despacho podría quedar asociado a otra persona.',
 'id-date':'Una fecha de emisión futura o inválida impide establecer la vigencia del documento al momento de la atención y exige aclarar su origen.',
 'doctor-rut':'Un RUT de prescriptor errado puede atribuir la receta a otro profesional e impedir confirmar quién indicó el medicamento.',
 'doctor-missing':'Sin los datos del prescriptor, es difícil confirmar la autoría de la receta y aclarar dudas sobre el tratamiento.',
 'patient-rut':'Despachar con un RUT o DNI errado puede entregar el medicamento a la persona equivocada, dejar al paciente sin su tratamiento y dificultar el seguimiento del despacho.',
 'foreign-label':'Si falta la glosa (EXTRANJERO), el DNI puede interpretarse como un RUT chileno y el despacho puede quedar asociado a un registro equivocado.',
 'rx-registry':'Un Número de Registro errado impide asegurar qué producto exacto se está entregando. El paciente debe volver con la receta corregida por el médico.',
 'rx-expired':'Una receta vencida puede corresponder a un tratamiento que ya cambió. Dispensarla puede reactivar una indicación desactualizada.',
 'rx-date':'Una fecha de emisión inválida o futura impide establecer cuándo se indicó el tratamiento y comprobar que la receta está vigente.',
 'rx-cheque':'El formato de receta cheque permite seguir el folio y su despacho. Aceptar otro formato pierde ese control y deja la entrega sin el respaldo exigido en el juego.',
 underage:'En este caso se requería verificar la edad antes de entregar un medicamento controlado. Omitir el control puede exponer a un menor a un uso que requiere supervisión.',
 stock:'Registrar una entrega sin existencias descuadra el inventario y deja al paciente con un despacho anotado sin haber recibido el medicamento.',
 'id-fraud':'Aceptar un carnet falsificado permite que otra persona retire medicamentos bajo una identidad falsa y rompe la trazabilidad del despacho.',
 'birth-fraud':'Una fecha de nacimiento adulterada puede ocultar la edad real y permitir que se eludan los controles de identidad y edad.',
 'id-record':'Si los datos registrales del carnet y la ficha difieren, verifica a quién pertenece el documento antes de asociar el despacho a esa identidad.',
 'doctor-unregistered':'Un prescriptor inexistente impide confirmar la autoría de la receta. El paciente podría recibir un medicamento que ningún profesional indicó.',
 'doctor-mismatch':'Si el nombre y el RUT identifican a personas distintas, el tratamiento puede quedar atribuido a un profesional que nunca firmó esa receta.',
 'signature-mismatch':'Una firma ajena a la muestra del SIS puede atribuir a un profesional un tratamiento que nunca autorizó.',
 'doctor-unauthorized':'El título del emisor coincide con el registro, pero en este caso no le permite indicar el tratamiento. Dispensarlo deja al paciente con una indicación sin respaldo médico.',
 'doctor-title':'Un título profesional falso impide confirmar que quien firmó podía indicar el tratamiento. El paciente queda expuesto a una prescripción sin respaldo profesional.',
 'stolen-folio':'Un folio denunciado como robado puede circular con firmas o tratamientos inventados. Aceptarlo permite que se use el talonario para obtener medicamentos.',
 'qr-unchecked':'Sin verificar el código electrónico, se puede entregar un medicamento con una receta inválida, alterada o que ya fue utilizada.',
 'id-age-unverified':'Si la edad no se puede comprobar, el medicamento controlado podría llegar a una persona que requiere supervisión.',
 'qr-invalid':'Si el código no se puede verificar, no es posible cotejar la receta con su registro digital ni confirmar que siga disponible para despacho.',
 'rx-call':'Si el prescriptor o su equipo desconoce la receta, despacharla puede entregar un medicamento que nunca fue indicado por ese profesional.',
 'rx-fraud':'Una receta electrónica incongruente puede contener datos alterados. Comprueba qué dato rechazó el verificador antes de decidir cómo proceder.',
 'rx-duplicate':'Volver a despachar el mismo folio puede duplicar la cantidad indicada y aumentar el riesgo de sobredosis o desvío.',
 'paper':'Una tarjeta o un papel sin indicación médica carece de los datos necesarios para sustentar una entrega de medicamentos.',
 bribe:'Aceptar dinero para saltarse un control permite que un medicamento salga sin receta o fuera del inventario y facilita su desvío.',
 'unwarranted-report':'Una notificación sin respaldo puede atribuir una irregularidad al paciente o al prescriptor e iniciar una revisión injustificada.',
 'wrong-return':'Devolver por un motivo que no corresponde dificulta que el paciente sepa qué corregir y puede obligarlo a volver sin resolver el problema.',
 'valid-care':'Interrumpir una atención en regla puede retrasar el inicio del tratamiento o dejar al paciente sin una dosis que necesita.',
 'wrong-decision':'Una decisión que no responde a la irregularidad observada deja el problema sin resolver y dificulta prevenir que se repita.',
 'unofficial-sale':'Una venta fuera del inventario elimina el registro de a quién se entregó el medicamento y facilita su uso sin control o su desvío.',
 'receipt-missing':'Ingresar cajas que no llegaron crea existencias ficticias. La farmacia puede prometer un despacho que luego no podrá completar.',
 'receipt-wrong':'Ingresar una presentación distinta a la recibida puede hacer que se entregue por error otro medicamento o una concentración diferente.',
 'receipt-damaged':'Ingresar una caja dañada como disponible puede poner en circulación un medicamento cuyo envase ya no garantiza su protección.',
 'receipt-inconsistent':'Aceptar un pedido que no coincide con la guía deja un inventario poco fiable y hace más difícil rastrear lo que realmente llegó.',
 'receipt-unsubstantiated':'Reportar una diferencia que no se comprobó puede iniciar una corrección innecesaria y demorar el ingreso de medicamentos aptos.',
 'receipt-category':'Clasificar mal una incidencia puede llevar a pedir un reemplazo equivocado o a dejar disponible un producto que debía separarse.',
 'receipt-count':'Un recuento errado distorsiona las existencias y puede hacer que se acepte un despacho que la farmacia no tiene cómo completar.',
 'stock-gap':'Una diferencia entre el stock físico y el digital puede ocultar una pérdida o un movimiento sin registrar. La farmacia puede comprometer unidades que no tiene.',
 'book-dispatch':'Si la salida no figura en el libro, cuesta vincular el medicamento entregado con su receta y explicar por qué disminuyó el stock.',
 'book-receipt':'Si el ingreso no figura en el libro, queda incompleta la trazabilidad del origen del medicamento y de las unidades recibidas.',
 'general-review':'Un registro incompleto dificulta reconstruir qué ocurrió y detectar a tiempo errores de identificación, dispensación o inventario.'
};
const REVIEW_PATIENT_KINDS={
 typo:'patient-rut',different:'patient-rut',prescriberTypo:'doctor-rut',expired:'rx-expired',
 wrongtype:'rx-cheque',wrongtypeRepeat:'rx-cheque',stolen:'stolen-folio',double:'rx-duplicate',
 electronicRepeat:'rx-duplicate',signatureFraud:'signature-mismatch',sicolasMuros:'doctor-unregistered',fakeDoctor:'doctor-unregistered',
 prescriberMismatch:'doctor-mismatch',fakeid:'id-fraud',tuguelFake:'id-fraud',rufus:'id-fraud',idBirthDateFraud:'birth-fraud',
 idExpired:'id-expired',tuguelExpired:'id-expired',idFuture:'id-date',idSexMismatch:'id-record',
 podiatristRx:'doctor-unauthorized',tmFraud:'doctor-title',underage:'underage',chinese:'paper',giftPaper:'paper',tarotera:'paper',abuelo:'paper',clubNocturno:'paper',bribe:'bribe'
};
function patientReviewReasons(p,expected,reportCategory,returnReason,docStatus,fieldReasons,outstandingChecks=[]){
 const reasons=[...outstandingChecks,...fieldReasons];
 if(p.noDocument)reasons.unshift('id-missing');
 else if(docStatus.status==='expired')reasons.push('id-expired');
 else if(docStatus.status==='future'||(docStatus.status==='invalid'&&!invalidBirthDate(p)))reasons.push('id-date');
 if(sexFieldMismatch(p))reasons.push('id-record');
 if(p.callRejected)reasons.unshift('rx-call');
 if(electronicValidationFailed(p)&&!fieldReasons.length)reasons.unshift('rx-fraud');
 if(p.qrValidation==='invalid')reasons.unshift('qr-invalid');
 if(!isPaperEvent(p)&&p.kind!=='bribe'){
  const prescriberStatus=lookupPrescriber(p).status;
  if(prescriberStatus==='unknown')reasons.push('doctor-unregistered');
  if(prescriberStatus==='mismatch')reasons.push('doctor-mismatch');
 }
 if(isStolenPrescription(p))reasons.unshift('stolen-folio');
 if(!validPrescriptionSignature(p))reasons.push('signature-mismatch');
 const kindReason=declaresTechnologistTitle(p)?'doctor-unauthorized':p.variantImpostor===true?'id-fraud':REVIEW_PATIENT_KINDS[p.kind];
 if(kindReason&&!reasons.includes(kindReason))reasons.push(kindReason);
 if(returnReason)reasons.unshift('wrong-return');
 if(reportCategory&&expected==='dispense')reasons.unshift('unwarranted-report');
 if(!reasons.length)reasons.push(expected==='dispense'?'valid-care':'wrong-decision');
 return [...new Set(reasons)];
}
function inspectionReviewReasons(issue,error){
 if(issue.type==='clean')return [];
 if(issue.type==='book')return [issue.kind==='dispatch'?'book-dispatch':'book-receipt'];
 if(issue.type==='gap')return ['stock-gap'];
 if(issue.type==='fakeDoctor')return ['doctor-unregistered'];
 if(error?.reviewReasons?.length)return error.reviewReasons;
 // Los expedientes ya guardados pueden conservar solo el motivo en texto.
 const legacy=issue.text||'';
 if(legacy.startsWith('Dispensación clandestina'))return ['unofficial-sale'];
 if(legacy.startsWith('Recepción inconsistente'))return ['receipt-inconsistent'];
 if(legacy.startsWith('Se notificó una diferencia no sustentada'))return ['receipt-unsubstantiated'];
 if(legacy.startsWith('Incidencia de guía'))return ['receipt-category'];
 if(legacy.startsWith('Recuento incorrecto'))return ['receipt-count'];
 if(legacy.includes('no porta documento')||legacy.includes('No entregó cédula'))return ['id-missing'];
 if(legacy.includes('(EXTRANJERO)'))return ['foreign-label'];
 if(legacy.includes('no coincide con el DNI')||legacy.includes('RUT de la receta no coincide'))return ['patient-rut'];
 if(legacy.includes('Código electrónico no validable'))return ['qr-invalid'];
 if(legacy.includes('Receta electrónica falsa'))return ['rx-fraud'];
 return [REVIEW_PATIENT_KINDS[error?.kind]||(error?.kind?'valid-care':'general-review')];
}

function assignLegacyErrorIds(state){
 // Las faltas se agregan al final del historial. Cada posición conserva su identidad.
 state.errors.forEach((error,index)=>{if(!error.id)error.id='falta-'+(index+1);});
}
function addProfessionalError(error){
 game.errors.push({...error,id:'falta-'+(game.errors.length+1)});
 try{const sq=dayStats().seq,l=sq[sq.length-1];if(l&&l.k==='bad'&&error.patient&&l.name===error.patient)l.reasons=error.reviewReasons||[]}catch(e){}
}
function getInspectionIssue(state=game){
 assignLegacyErrorIds(state);
 // La fiscalización da prioridad a casos graves pendientes: un despacho erróneo
 // no queda oculto por un asiento de libro atrasado de menor gravedad.
 const fake=state.errors.find(x=>!x.reported&&x.type==='fakeDoctor'&&x.day<state.day);
 const serious=state.errors.find(x=>!x.reported&&x.level==='grave'&&x.day<state.day && x.type!=='fakeDoctor');
 if(serious)return {type:'error',level:'grave',proof:false,text:serious.desc,errorId:serious.id,error:serious,rxFolio:serious.rxFolio,drug:serious.drug,patient:serious.patient};
 if(fake)return {type:'fakeDoctor',level:'leve',proof:false,text:fake.desc,errorId:fake.id,error:fake};
 const gap=Object.keys(state.inventoryGap||{}).find(x=>state.inventoryGap[x]!==0);
 if(gap)return {type:'gap',drug:gap,level:'moderada',proof:false,text:`Diferencia entre existencia física y digital de ${drugName(gap)}.`};
 const oldD=(state.dispatches||[]).find(x=>x.day<state.day&&!x.posted&&DRUGS[x.drug]?.book&&!state.reviewedMoves?.['dispatch-'+x.day+'-'+x.drug]);
 const oldR=(state.receipts||[]).find(x=>x.day<state.day&&!x.posted&&DRUGS[x.drug]?.book&&!state.reviewedMoves?.['receipt-'+x.day+'-'+x.drug]);
 if(oldD)return {type:'book',kind:'dispatch',day:oldD.day,drug:oldD.drug,level:'leve',proof:true,text:`Egreso de ${drugName(oldD.drug)} sin transcribir al libro. Existe receta archivada.`};
 if(oldR)return {type:'book',kind:'receipt',day:oldR.day,drug:oldR.drug,level:'leve',proof:true,text:`Ingreso de ${drugName(oldR.drug)} sin transcribir al libro. Existe guía respaldatoria.`};
 const err=state.errors.find(x=>!x.reported&&x.day<state.day);
 if(err)return {type:'error',level:err.level,proof:false,text:err.desc,errorId:err.id,error:err,rxFolio:err.rxFolio,drug:err.drug,patient:err.patient};
 return {type:'clean',level:'none',proof:false,text:'Registros y documentos revisados: sin diferencias identificadas.'};
}
const MAX_INSPECTION_FINE=18000,SLIGHT_EXPIRY_FINE=12000,SLIGHT_EXPIRY_DAYS=7,INSPECTOR_GOOD_MOOD_P=0.3;
// Días de atraso de una receta ya vencida (0 si está vigente).
function rxDaysOverdue(p,day=game.day){const e=rxExpiryDate(p),t=parseCalendarDate(dateOf(day));return e&&t&&e<t?Math.round((t-e)/86400000):0}
function calculateFine(level){
 if(level==='none')return 0;
 game.infractions++;
 if(game.infractions===1)return 0;
 const base={leve:4000,moderada:10000,grave:20000}[level]||4000;
 const multiplier=Math.min(2,1+(game.infractions-2)*.25);
 return Math.min(MAX_INSPECTION_FINE,Math.round(base*multiplier));
}
function inspectDecision(action){
 let issue=game.inspectionIssue;
 if(!issue||game.scene!=='inspector')return;
 if(game.inspectionResolutionLocked)return;
 if(game.inspectionDone || (game.inspections||[]).some(x=>x.day===game.day)){
  if(!game.inspectionDone){game.inspectionDone=true;game.inspectionResolutionLocked=true;game.inspectionOutcome=game.inspectionOutcome||{fine:game.inspections.find(x=>x.day===game.day)?.fine||0,action:'acknowledge',issue:issue.text,number:game.infractions};save();}
  goScene('close');return;
 }
 if(action==='rectify'&&!issue.proof){toast('Esta observación no admite rectificación sin respaldo documental.');return;}

 const isError=issue.type==='error'||issue.type==='fakeDoctor';
 const error=isError?game.errors.find(entry=>entry.id===issue.errorId):null;
 if(isError&&(!error||error.reported)){
  game.inspectionIssue=getInspectionIssue();
  ui.modal=null;save();render();return;
 }

 game.inspectionResolutionLocked=true;
 if(issue.type==='book'){game.reviewedMoves=game.reviewedMoves||{};game.reviewedMoves[issue.kind+'-'+issue.day+'-'+issue.drug]=true}
 if(action==='rectify'&&issue.proof){postMovements(issue.day,issue.kind,true)}
 if(issue.type==='gap' && issue.drug && game.inventoryGap[issue.drug]){const gap=game.inventoryGap[issue.drug];const drug=issue.drug;game.stock[drug]=Math.max(0,game.stock[drug]-gap);game.bookStock[drug]=Math.max(0,game.bookStock[drug]-gap);game.ledger.push({day:game.day,originalDay:game.day,drug,kind:'adjustment',rectification:true,folio:'—',recipes:0,egress:0,ingress:0,balance:game.bookStock[drug],ref:'Inventario físico / observación SEREMI: ajuste documentado '+gap});game.inventoryGap[drug]=0;try{record(`Ajuste documentado de ${drugName(drug)} tras recuento físico. Diferencia: ${gap}.`)}catch(_){}}
 let fine=0,goodMood=false;
 if(issue.type==='fakeDoctor'){game.fakeDoctorFindings++;fine=game.fakeDoctorFindings===1?0:Math.round(4000*Math.min(2,1+(game.fakeDoctorFindings-2)*0.25));if(game.fakeDoctorFindings>=2)game.infractions++;}
 else{
  // 1.9.222: 30 % de las veces el fiscalizador anda de buen humor y solo deja una observación.
  if(issue.type!=='clean'&&Math.random()<INSPECTOR_GOOD_MOOD_P){goodMood=true;fine=0}
  else fine=calculateFine(issue.level);
 }
 // Receta vencida por pocos días: se aprecia la buena fe del profesional y la multa baja.
 if(error?.slightExpiry&&fine>SLIGHT_EXPIRY_FINE)fine=SLIGHT_EXPIRY_FINE;
 game.finesToday+=fine;
 game.inspections=game.inspections||[];
 if(!(game.inspections||[]).some(x=>x.day===game.day))game.inspections.push({day:game.day,issue:issue.text,action,fine,index:game.infractions,errorId:issue.errorId,
   ...(action==='acknowledge'&&issue.type!=='clean'?{responsibilityAccepted:true}:{})});
 if(error){
  error.reported=true;
  if(!error.moraleHandled&&(error.level==='grave'||issue.type==='fakeDoctor')){
   changeMood('qf',-8,'La SEREMI detectó una dispensación irregular');
   error.moraleHandled=true;
  }
 }
 game.inspectionDone=true;
 game.inspectionOutcome={fine,action,issue:issue.text,number:game.infractions,goodMood};
 save();
 try{addNotice('inspeccion-'+game.day,'RESULTADO FISCALIZACIÓN',`${issue.text} · ${fine?'Multa ficticia '+pesos(fine):goodMood?'El fiscalizador andaba de buen humor: observación sin multa':'Observación sin multa'}.`,'seremi');}catch(_){}
 try{record(`Fiscalización: ${issue.text} ${fine?`Multa ${pesos(fine)}.`:'Sin multa.'}`);}catch(_){}
 toast(action==='rectify'?'Rectificación registrada. Pasando al cierre.':issue.type==='clean'?'Fiscalización cerrada. Pasando al cierre.':'Observación registrada. Pasando al cierre.');
 goScene('close');
}
// Historias cotidianas originales. Guardamos el relato del día para que no cambie al abrir un menú.
const SCHOOL_STORIES=[
 'En ciencias conoció a Sofía: hicieron un volcán con bicarbonato y ahora insiste en que la cocina es un laboratorio.',
 'Se hizo amigo de Benjamín, que intercambia lápices como si fueran acciones de la bolsa.',
 'La profesora lo felicitó por leer en voz alta. Cobró el aplauso con una reverencia demasiado larga.',
 'En recreo inventó una liga de fútbol con una pelota de papel. El VAR era una compañera con una regla.',
 'Conoció a Emilia y le mostró un dibujo de un pudú astronauta. Ella pidió uno para su cuaderno.',
 'Le tocó cuidar una planta de la sala. La bautizó Don Fotosíntesis y le contó sus problemas.',
 'En matemáticas resolvió el ejercicio correcto, pero explicó que llegó ahí con la ayuda de un dinosaurio invisible.',
 'Su compañero Matías le prestó una goma. Charlitos dijo que ahora eran socios de una empresa.',
 'Hoy hizo una tarjeta para tu farmacia: dibujó a un cliente con veinte recetas y ninguna paciencia.',
 'En música le prestaron un pandero y anunció que formará una banda llamada Los Comprimidos.',
 'Llevó una hoja seca al colegio porque, según él, era un fósil del otoño.',
 'La profesora pidió una frase con la palabra receta. Escribió: «Papá, receta por favor, pero con vacaciones».',
 'Conoció a Vicente. Su amistad comenzó al descubrir que ambos odian la coliflor.',
 'En el recreo descubrió una piedra brillante. La declaró tesoro nacional de su bolsillo.',
 'Hoy se sentó junto a Fernanda, que le enseñó a dibujar gatos con tres líneas.',
 'Inventó un club secreto con clave de acceso: «No contárselo a la profe». Duró ocho minutos.',
 'Ayudó a una compañera con la tarea y se autoproclamó profesor suplente de la mesa cuatro.',
 'En educación física llegó segundo. Dice que habría ganado si los zapatos tuvieran turbo.',
 'Llevó un dibujo de tu farmacia a la sala. El letrero decía «Aquí no se fía, salvo cariño».',
 'En el almuerzo conoció a Diego, que compartió una mandarina y le contó un chiste terrible.',
 'Construyó un robot con cajas recicladas. El robot solo sabe decir «recreo».',
 'Hoy le enseñaron sobre el sistema solar. Insiste en que Plutón merece un abogado.',
 'Junto a Antonia inventó un idioma secreto. Olvidaron la traducción antes del timbre.',
 'Ganó una partida de ajedrez por accidente y pidió que lo llamaran «maestro Charlitos».',
 'Hoy dibujó a su familia como superhéroes. Tu superpoder era encontrar cosas perdidas.',
 'En biblioteca encontró un libro de animales de Chile y eligió al pudú como su nuevo jefe.',
 'Su amiga Camila le prestó un lápiz verde. Dice que con él escribe tres veces más elegante.',
 'Le tocó dar los buenos días en el curso y agregó un discurso de seis minutos.',
 'Inventó una moneda de papel para comprar minutos extra de recreo. Nadie aceptó el cambio.',
 'La tarea era escribir un deseo. Escribió: «Que mañana haya menos tarea y más pan con palta».',
 'Junto a Tomás dibujó un mapa del colegio con un «tesoro» detrás del bebedero.',
 'Le preguntaron qué quería ser de grande. Respondió: «Primero quiero llegar al viernes».',
 'En clase de arte pintó una jirafa azul. Defendió su decisión diciendo que era una jirafa nocturna.',
 'Hoy aprendió a hacer origami y dejó tres barcos de papel escondidos en su mochila.',
 'Hizo un nuevo amigo, Nicolás. Ahora comparten la responsabilidad de cuidar una pelota imaginaria.',
 'La profesora pidió silencio; Charlitos levantó la mano para preguntar cuánto silencio exactamente.'
];
const REST_STORIES=[
 'Se quedó en casa descansando. Dijo que el control remoto es una gran responsabilidad.',
 'Hoy descansó con un libro de dinosaurios; decidió que el más simpático es el que no muerde.',
 'No fue al colegio y su amiga Sofía le mandó los apuntes con un dibujo de un pudú.',
 'Hizo la tarea desde el sillón. La terminó y se premió con una siesta de cuatro minutos.',
 'Benjamín le mandó un audio del recreo. Charlitos respondió que igual ganaría en una carrera de almohadas.',
 'Se sintió cansado, pero alcanzó a dibujar un cohete en el que todos sus amigos tienen asiento.'
];
const HOSPITAL_STORIES=[
 'La enfermera comentó que está más tranquilo. Charlitos le preguntó si el suero también necesita vacaciones.',
 'Hoy recibió un dibujo de Emilia y lo pegó junto a su cama. El pudú dibujado tiene capa.',
 'Le tomaron controles y pudo descansar. Preguntó si las máquinas hacen ruido porque están conversando.',
 'La profesora envió un mensaje para que no se preocupe por las tareas. Charlitos pidió conservarlo por escrito.',
 'En la visita de la tarde sonrió al ver a su familia; quería saber quién estaba cuidando su colección de piedras.',
 'Su ánimo mejoró un poco después de una videollamada con Benjamín. Los dos hablaron del recreo.',
 'Hoy pasó una jornada tranquila bajo observación. El personal confirmó que seguirá acompañado.',
 'Charlitos dibujó la habitación con una ventana enorme y un letrero: «Se reciben abrazos».',
 'Los médicos revisaron su evolución. Él preguntó si puede ponerle nombre al termómetro.',
 'Recibió una carta del curso. La leyó dos veces y guardó el sobre debajo de la almohada.',
 'Hoy se cansó más que ayer y prefirió dormir temprano. Se alegró cuando le llevaste su cuaderno.',
 'Pasó la tarde contando historias a su peluche. Según él, el peluche es un paciente exigente.'
];
function storyForDay(day,health){
 if(health==='hospitalizado')return `Hoy permanece hospitalizado. ${HOSPITAL_STORIES[(day*7+3)%HOSPITAL_STORIES.length]}`;
 if(health==='de alta')return 'Hoy le dieron el alta. Dijo que extrañará a las enfermeras, pero no a la comida del hospital. Está descansando en casa.';
 if(health==='ingresó al hospital')return 'Esta tarde tuvo que ingresar al hospital para recibir cuidados. Dejó su cuaderno abierto en la mesa y pidió que se lo llevaran mañana.';
 if(health==='en crisis'||health==='con molestias')return REST_STORIES[(day*5+1)%REST_STORIES.length];
 return SCHOOL_STORIES[(day-1)%SCHOOL_STORIES.length];
}
function closeDayGoHome(){
 if(game.tutorial){completePractice();return;}
 if(game.dayPay)return;
 game.dayPay=true;ui.fx='coin';
 // Bono visible por libros transcritos: no se basa en errores secretos ni delata recetas irregulares.
 const postedThisDay=[...game.dispatches,...game.receipts].filter(x=>x.day===game.day&&DRUGS[x.drug]?.book);
 const pendingBook=postedThisDay.filter(x=>!x.posted).length;
 game.dayBonus=postedThisDay.length && pendingBook===0 ? 4000 : 0;
 const comm=Math.min(game.dayCommission||0,COMMISSION_CAP);game.dayCommissionPaid=comm;
 game.dayIncome=baseWage()+comm+game.dayBonus;
 game.cash+=game.dayIncome-game.finesToday;
 game.hospital=game.hospital||{active:false,starts:0,days:0};
 const hospital=game.hospital;
 const isHospitalDay=hospital.active && game.day>=hospital.starts;
 let hospitalizedToday=false,dischargedToday=false;
 game.dayHospitalCost=0;
 if(isHospitalDay){
  hospitalizedToday=true;hospital.days++;
  game.dayHospitalCost=10000;
  if(hospital.days>=3){dischargedToday=true;hospital.active=false;}
 }
 let crisis=false,ailments=false,improving=false;
 if(hospitalizedToday){
  game.currentHealthEvent=dischargedToday?'de alta':'hospitalizado';
  game.carlitosHealth=dischargedToday?'de alta · en recuperación':'hospitalizado';
  changeMood('carlitos',dischargedToday?9:-2,dischargedToday?'Alta hospitalaria':'Jornada en el hospital');
 }else{
  crisis=game.day%4===0 || Math.random()<0.065;
  ailments=!crisis&&Math.random()<0.20;
  improving=!crisis&&!ailments&&Math.random()<0.26;
  game.currentHealthEvent=crisis?'crisis':ailments?'molestias':improving?'mejorando':'estable';
  game.carlitosHealth=crisis?'en crisis':ailments?'con molestias':improving?'mejorando':'estable';
  if(crisis){
   game.healthCrises++;
   game.crisesSinceAdmission++;
   changeMood('carlitos',-6,'Crisis de salud de Charlitos');
   if(game.crisesSinceAdmission>=3){
    game.crisesSinceAdmission=0;
    hospital.active=true;hospital.starts=game.day+1;hospital.days=0;
    game.currentHealthEvent='ingresó al hospital';
    game.carlitosHealth='ingresó al hospital · en observación';
    changeMood('carlitos',-8,'Ingreso hospitalario');
   }
  }
  else if(ailments)changeMood('carlitos',-3,'Molestias durante el día');
  else if(improving)changeMood('carlitos',11,'Un día de mejoría');
  else changeMood('carlitos',8,'Día estable y rutina familiar tranquila');
 }
 const storyStatus=game.currentHealthEvent;
 game.dayStoryKind=storyStatus;
 game.dayStory=storyForDay(game.day,storyStatus);
 game.lastFamilyGift='';
 game.dayTreatmentCost=3000;
 game.dayExpenses=12000+game.dayTreatmentCost+(crisis?25000:0)+(game.day%20===0?200000:0)+game.dayHospitalCost;
 game.dayInsFee=insuranceFeeToday();game.dayExpenses+=game.dayInsFee;
 game.dayInterest=game.debt>0&&unlocked('interest')?Math.ceil(game.debt*DEBT_INTEREST):0;game.debt+=game.dayInterest;
 if(game.day%20===0){game.dayBills=game.billsNext||monthlyBills();game.billsNext=null}else game.dayBills=[];
 if((game.day+1)%20===0&&!game.billsNext)game.billsNext=monthlyBills();
 game.dayExpenses+=game.dayBills.reduce((t,x)=>t+x[1],0);
 game.dayExpenses+=game.dayPurchases||0;
 planRobbery();
 game.couponUsedOnDay=null;
 if(hospitalizedToday)record(`Hospitalización de Charlitos: jornada ${hospital.days}, costo ${pesos(game.dayHospitalCost)}. ${dischargedToday?'Alta médica.':'Continúa en observación.'}`);
 if(hospital.active&&hospital.starts===game.day+1)record('Charlitos ingresó al hospital. Desde la siguiente jornada, se programaron tres días de hospitalización a $10.000 por día.');
 changeMood('qf',4,'Descanso y desconexión después del turno');
 metaAfterClose();game.scene='home';ui.modal='day-summary';record(`Jornada finalizada. Sueldo ${pesos(baseWage())}${comm?`; comisión ${pesos(comm)}`:''}; bono de libros ${pesos(game.dayBonus)}; multas ${pesos(game.finesToday)}. Charlitos: ${game.carlitosHealth}.`);save();render();
}

// A fixed narrative case uses the normal prescription, SIS and dispatch paths.
// The ending is armed only after stock is actually delivered.
function ensureSicolasPatient(){
 if(!game||game.tutorial||game.gameOver||game.day!==SIS_UNLOCK_DAY||!Array.isArray(game.patients))return;
 if(game.patients.some(x=>x.kind==='sicolasMuros')||game.patientIndex>=game.patients.length)return;
 const atStart=game.scene==='briefing'&&game.patientIndex===0&&!game.patientResult;
 game.patients.splice(atStart?0:game.patientIndex+1,0,makePatient('sicolasMuros',-1));
 save();
}
function maybeShowSisIntro(){
 if(!game||game.tutorial||game.gameOver||ui.modal||game.sisIntroSeen||!sisAvailable())return false;
 if(game.scene!=='briefing'&&game.scene!=='counter')return false;
 game.sisIntroSeen=true;ui.modal='sis-intro';save();return true;
}

// Ventanas de primera vez: aparecen una sola vez, el día en que cada mecánica entra en juego.
const INTROS={
 reposicion:{img:'assets/intros/reposicion.webp',day:5,scenes:['briefing','counter'],icon:'▦',title:'LA REPOSICIÓN CUESTA',body:'<p>Llegó un correo de <b>Interfurry</b>, tu distribuidor: «Estimada farmacia: el periodo de gracia terminó. Desde hoy la reposición se factura, y nuestro departamento de cobranzas ya amarró la corbata».</p><p>Desde hoy cada caja de reposición cuesta <b>$1.500</b>. La factura se descuenta con los gastos del día. Pide solo lo que necesites.</p>'},
 safe:{img:'assets/intros/safe.webp',day:6,scenes:['home'],icon:'▣',title:'NUEVO: CAJA FUERTE',body:'<p>Don Wilfredo, el cerrajero del barrio, pasó a saludar: «Vecino, tengo una caja fuerte de remate. Pesa como un elefante y la combinación es el año en que me casé, que prefiero olvidar».</p><p>Ya puedes comprarla en la casa ($15.000, guarda hasta $300.000). Lo que guardes adentro no se puede robar.</p>'},
 interest:{img:'assets/intros/interest.webp',day:7,scenes:['briefing','counter'],icon:'%',title:'LAS DEUDAS CRECEN',body:'<p>Llegó una carta del <b>Banco Cajita Vecina</b>. Su ejecutivo, el señor Interés Compuesto, escribe: «Hemos notado su deuda. Ella también nos ha notado a nosotros, y crece sola».</p><p>Desde hoy la deuda sube <b>3 % por cada día</b> pendiente. Abónala desde la casa en cuanto puedas.</p>'},
 insurance:{img:'assets/intros/insurance.webp',day:8,scenes:['home'],icon:'☂',title:'NUEVO: SEGURO Y ALARMA',body:'<p>Un vendedor de <b>Seguros Quillón</b> dejó su tarjeta en el mesón: «Don Mario Previsto, a sus órdenes. Cubrimos de todo, menos lo que usted esté pensando».</p><p>Ya puedes contratar una <b>alarma</b> y un <b>seguro</b> en la casa (pago inicial y cuota cada 7 días). No evitan los robos, pero amortiguan el golpe.</p>'},
 robos:{img:'assets/intros/robos.webp',day:7,scenes:['briefing','counter'],icon:'!',title:'EN EL BARRIO ESTÁN ROBANDO',body:'<p>Amaneció con la cortina de la botillería de la esquina forzada. Cabo Azucarinas y Cabo Carahue ya fueron a investigar, y volvieron con una sopaipilla.</p><p>Desde la jornada 9 pueden robar <b>dinero</b> por las noches (nunca medicamentos). Mañana pasará un vendedor de seguros: la alarma, el seguro y la caja fuerte te protegen; si te roban, puedes denunciar a Carabineros.</p>'},
 sorpresas:{img:'assets/intros/sorpresas.webp',day:10,scenes:['briefing','counter'],icon:'🔧',title:'GASTOS SORPRESA',body:'<p>Anoche el computador hizo un ruido como de tetera y despidió olor a tostada. Dicen que la farmacia está «cansada» después de tantas recetas.</p><p>Desde hoy pueden descomponerse cosas, y siguen así hasta que las repares en <b>REPARACIONES</b>. La primera posible es el <b>computador</b> (sin él no hay registro SIS). Más adelante se suman otras.</p>'},
 gotera:{img:'assets/intros/gotera.webp',day:12,scenes:['briefing','counter'],icon:'💧',title:'NUEVA FALLA: GOTERA',body:'<p>Con las lluvias, el techo de la bodega se rindió. Apareció un pato en el charco y nadie sabe de dónde salió.</p><p>Ahora el techo puede gotear: cada día sin reparar se pierden 1 o 2 cajas de un medicamento al azar, y la merma hay que anotarla en el libro.</p>'},
 cortina:{img:'assets/intros/cortina.webp',day:14,scenes:['briefing','counter'],icon:'▤',title:'NUEVA FALLA: CORTINA',body:'<p>La cortina metálica lleva años pidiendo ayuda con un chirrido que ya es parte del barrio. Hoy, por fin, empezó a atascarse.</p><p>Puede trabarse: mientras no la repares llega solo la mitad de los pacientes comunes (los personajes especiales llegan igual).</p>'},
 telefono:{img:'assets/intros/telefono.webp',day:15,scenes:['briefing','counter'],icon:'☎',title:'NUEVA FALLA: TELÉFONO',body:'<p>El gato de la vecina descubrió que el teléfono de la farmacia es tibio y se sienta encima durante horas. El aparato no lo ha tomado bien.</p><p>Desde hoy el teléfono puede quedar descompuesto en cualquier momento. Sin él no puedes llamar a los médicos hasta repararlo.</p>'},
 refri:{img:'assets/intros/refri.webp',day:16,scenes:['briefing','counter'],icon:'❄',title:'NUEVA FALLA: REFRIGERADOR',body:'<p>El refrigerador empezó a hacer un ruido como de ballena varada. El técnico dice que es «una fase» y que se le pasa, o no.</p><p>Si se echa a perder, <b>no podrás dispensar medicamentos refrigerados</b>: insulinas, semaglutida, liraglutida y suspensiones de amoxicilina. Devuelve al paciente hasta repararlo.</p>'},
 tienda:{day:11,scenes:['home'],icon:'🛒',title:'NUEVO: TIENDA EN LÍNEA',body:'<p>Tu sobrino instaló internet en la casa y dejó abierta una página: <b>MercaFarma.cl</b>, «hasta lo que no sabías que necesitabas». El repartidor llega al instante, nadie pregunta cómo.</p><p>Desde la casa, <b>TIENDA EN LÍNEA</b> vende <b>mejoras</b> que hacen mucho menos probables las fallas (computador, techo, cortina, teléfono, refrigerador; puedes comprarlas cuando quieras, incluso antes de que ocurra la falla) y <b>objetos</b> como dulces y telas limpias. Se paga con el efectivo de la farmacia.</p>'},
 pago:{img:'assets/intros/pago.webp',day:19,scenes:['home'],icon:'$',title:'MAÑANA ES DÍA DE PAGO',body:'<p>Doña Gladys, la casera, dejó una nota bajo la puerta: «Mañana paso por el arriendo. Llevo galletas, pero no son para usted».</p><p>Cada 20 jornadas se pagan el <b>arriendo</b> y las <b>cuentas</b> de luz, agua y gas. Revisa el aviso de la casa. Si no alcanza, la diferencia queda como deuda; puedes retirar de la <b>CAJA FUERTE</b> antes de cerrar.</p>'}
 ,mercafarma:{img:'assets/intros/mercafarma.webp',day:19,scenes:['home'],icon:'📦',title:'INTERFURRY SE DESPIDE',body:'<p>Llegó un correo de <b>Interfurry</b>: «Estimada farmacia: por reestructuración estratégica (ahora vendemos bolsos de cuero), el despacho de hoy fue el último. Les deseamos éxito en sus futuras gestiones. Atte., el departamento de cobranzas».</p><p>Desde mañana la reposición se pide en <b>MercaFarma.cl</b>. Para hacer tu primer pedido, esta misma noche: <b>1)</b> abre <b>TIENDA EN LÍNEA</b> → pestaña <b>PEDIDOS</b>; <b>2)</b> mira la lista <b>RECOMENDADOS</b> y pulsa <b>AGREGAR LO QUE FALTA</b>; <b>3)</b> revisa el total y pulsa <b>PAGAR Y PEDIR</b>.</p><p>La caja llega a la <b>jornada siguiente</b>, con una sola guía, y puede venir con errores: revisa antes de ingresar.</p>'},
 grooming:{day:33,scenes:['briefing','counter'],when:()=>groomingBanned(),img:'assets/intros/grooming.webp',icon:'⛔',title:'ALERTA SEREMI · DRA. ALICE GROOMING',body:'<p>Esta mañana SEREMI informa que el paciente <b>Gordon Degadillo Barriga</b> falleció por desnutrición. La <b>Dra. Alice Grooming</b> fue detenida y no puede emitir más recetas.</p><p><b>Desde hoy y para siempre, rechaza toda receta firmada por ella.</b> Si llega una, consulta el Registro SIS y notifica a SEREMI por receta no válida.</p><p class="mini">Situación ficticia con fines narrativos.</p>'},
 comision:{day:20,tutorial:'mercafarma',scenes:['briefing','counter'],icon:'💼',title:'NUEVO CONTRATO Y STOCK PROPIO',body:'<p>Don Wilfredo, el dueño del local, dejó una carta: «Desde hoy ganas un <b>sueldo base de $32.000</b> más una <b>comisión por cada despacho correcto</b>: $1.000 un genérico, $2.000 uno común, $4.000 uno de alto costo, $6.500 un controlado y $8.000 uno refrigerado especial. Si devuelves o denuncias bien una receta mala, igual te pago $500. Despachar mal no paga nada».</p><p>Además, desde hoy <b>todos los medicamentos tienen stock</b> (se repartió un inventario inicial). Si un paciente con la receta <b>en regla</b> se va sin su medicamento por falta de stock, es un <b>strike</b>: <b>4 strikes en 5 jornadas y la SEREMI clausura la farmacia</b>. Revisa el stock y pide a tiempo.</p>'}
};
function maybeShowIntro(){
 if(!game||game.tutorial||game.gameOver||ui.modal)return false;
 if(game.day>=61&&!game.yearEndSeen&&['briefing','counter'].includes(game.scene)){game.yearEndSeen=true;ui.modal='year-end';save();return true}
 game.introsSeen=game.introsSeen||{};
 for(const [k,it] of Object.entries(INTROS)){
  if(game.introsSeen[k]||game.day<it.day||!it.scenes.includes(game.scene))continue;
  if(k==='pago'&&(game.day+1)%20!==0)continue;
  if(it.when&&!it.when())continue;
  game.introsSeen[k]=true;ui.modal='intro:'+k;save();return true;
 }
 return false;
}
function introHtml(k){const it=INTROS[k];if(!it)return '';return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="intro-title"><div class="modal sis-intro-modal intro-pic-modal">${it.img?`<img class="intro-pic" src="${assetUrl(it.img)}" alt="">`:`<div class="sis-intro-icon" aria-hidden="true">${it.icon}</div>`}<h2 id="intro-title">${it.title}</h2>${it.body}<div class="btn-row">${btn('ENTENDIDO','intro-ok','green')}${it.tutorial?btn('VER TUTORIAL','mf-tutorial','cream'):''}</div></div></div>`}
// ---------- Cierre de año (al terminar la jornada 60) ----------
function yearEndHtml(){
 const fines=(game.inspections||[]).reduce((a,i)=>a+(i.fine||0),0),net=game.cash-game.debt;
 const ok=game.successfulAttentions||0,err=(game.errors||[]).length;
 const line=(a,b)=>`<div class="money-line"><span>${a}</span><strong>${b}</strong></div>`;
 const mood=game.moodCarlitos>=70&&game.moodQf>=60?'Charlitos te espera en casa con buen ánimo y la familia se siente acompañada.':'En casa se nota el cansancio: Charlitos y tu familia te necesitan más cerca.';
 const biz=net>=100000?'La farmacia cerró el año con las cuentas ordenadas.':net>=0?'La farmacia sigue de pie, con las cuentas justas.':'La farmacia sigue abierta, pero las deudas pesan.';
 return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="year-title"><div class="modal sis-intro-modal year-end-modal"><img class="robbery-art" src="${assetUrl('assets/intros/cierre-anio.webp')}" alt="La farmacia de noche, con el químico revisando los libros del año" draggable="false"><div class="sis-intro-icon" aria-hidden="true">★</div><h2 id="year-title">CIERRE DE AÑO · 60 JORNADAS</h2><p>Pasaron sesenta jornadas desde que abriste la cortina por primera vez. ${biz} ${mood}</p><div class="paper">${line('Efectivo en caja',pesos(game.cash))}${line('Deuda pendiente',pesos(game.debt))}${line('Despachos correctos',ok)}${line('Errores profesionales',err)}${line('Fiscalizaciones',(game.inspections||[]).length)}${line('Multas acumuladas',pesos(fines))}${line('Pacientes en el álbum',albumCount()+' / '+ALBUM.length)}</div><p class="small">El químico farmacéutico es guardián de la salud de las personas. Puedes seguir atendiendo: la farmacia no se cierra.</p><div class="btn-row">${btn('SEGUIR JUGANDO','year-end-ok','green')}${btn('MENÚ PRINCIPAL','menu','dark')}</div></div></div>`;
}
function ensureDaySevenPatient(){
 if(game.day!==7||game.gameOver||!['briefing','counter','inspect'].includes(game.scene))return;
 if(game.specialEvents.daySevenCaseGenerated)return;
 if(game.patients.some(p=>p.storyEvent==='day-seven-false-prescription')){
  game.specialEvents.daySevenCaseGenerated=true;
  return;
 }
 const patient=makePatient('fakeDoctor',70);
 Object.assign(patient,{
  storyEvent:'day-seven-false-prescription',drug:'clonazepam05',rxType:'RETENIDA',qty:7,
  gaveId:true,noDocument:false,idUndercover:false,
  birthDate:'18/04/1987',registeredBirthDate:'18/04/1987',
  issue:'Receta de siete cajas emitida por un prescriptor inexistente en el registro SIS.',
  quote:'Buenas tardes. Vengo a retirar las siete cajas indicadas en esta receta.'
 });
 initializeIdentityDocument(patient,game.day);
 initializeForeignPrescriptionId(patient);
 game.patients.push(patient);
 game.specialEvents.daySevenCaseGenerated=true;
 save();
}
function activateDaySevenEnding(){
 const consequence=game?.daySevenConsequence;
 if(!consequence||game.day<consequence.due)return false;
 const firstArrival=game.gameOverReason!=='day-seven-false-prescription';
 game.gameOver=true;
 game.gameOverReason='day-seven-false-prescription';
 game.scene='gameover';
 game.patients=[];
 game.patientIndex=0;
 game.patientResult=null;
 game.pendingGift=null;
 ui.modal=null;
 ui.notifyOutcome=null;
 if(firstArrival){
  record(`Día ${game.day}: SEREMI llega con la policía por la receta falsa ${consequence.folio} despachada el día 7. El paciente falleció por suicidio. El QF es detenido. Final de la partida.`);
  save();
 }
 return true;
}
function daySevenEndingHtml(){
 if(!game.daySevenConsequence.noticeSeen){
  return `<section class="content ending-credits"><div class="paper center"><h2>AVISO DE CONTENIDO</h2><p>El final que sigue trata sobre el suicidio de un paciente tras recibir un medicamento con una receta falsa. No muestra escenas explícitas.</p><p>${TRAGEDY_HELP}</p><p class="mini">Es una situación ficticia con fines narrativos.</p></div></section>${actionbar([['CONTINUAR','day-seven-notice','cream'],['MENÚ PRINCIPAL','menu','dark']])}`;
 }
 if(!game.daySevenConsequence.creditsShown){
  return `${stage('inspection','DÍA 8 · SEREMI Y POLICÍA','La farmacia permanece cerrada')}<section class="content"><div class="paper"><h2>LA ÚLTIMA RECETA</h2><p>Esta mañana no hay pacientes esperando. Un fiscalizador de SEREMI entra acompañado por la policía.</p><p>«El paciente que retiró siete cajas ayer falleció por suicidio. La receta era falsa. El médico que aparece en ella no existe».</p><p>El fiscalizador deja la copia de la receta sobre el mostrador. La policía te comunica que quedas detenido por tu participación en este caso.</p><p>La farmacia cierra. Tu partida termina aquí.</p></div></section>${actionbar([['VER CRÉDITOS','day-seven-credits','cream']])}`;
 }
 return `<section class="content ending-credits"><figure class="ending-family"><img src="${assetUrl('assets/endings/familia-dia-8.webp')}" alt="Charlitos y su madre lloran juntos en casa, junto a una silla vacía"></figure><div class="paper center"><h2>RECIPE, PLEASE</h2><p>En casa, Charlitos y su madre lloran juntos. Tu silla queda vacía.</p><p>Una persona perdió la vida. Su familia también queda enfrentando su ausencia.</p><p>El químico farmacéutico es guardián de la salud de las personas.</p><p class="small">Creado por Carlos Sebastián Neira Ibacache.</p><p><b>FIN DE LA PARTIDA</b></p></div></section>${actionbar([['NUEVA PARTIDA','new','green'],['MENÚ PRINCIPAL','menu','dark']])}`;
}

// ---------- Pacientes trágicos (receta falsa: folio robado o médico inventado) ----------
// Los 4 aparecen en la misma partida: probabilidad diaria base + garantías escalonadas (el 1.º a más tardar el día 20, el 2.º el 26, el 3.º el 32 y el 4.º el 38).
const TRAGEDY_MIN_DAY=9,TRAGEDY_DAILY_P=0.06,TRAGEDY_GUARANTEE=[20,26,32,38];
const HELPLINE_TEXT='En Chile puedes llamar gratis y a cualquier hora a la línea de prevención del suicidio *4141 (desde celular). En una emergencia, llama al 131.';
const TRAGEDY_HELP='Si tú o alguien cercano está pasando por un momento muy difícil, '+HELPLINE_TEXT.charAt(0).toLowerCase()+HELPLINE_TEXT.slice(1);
const NOTICE_FICTION='Recipe, Please es una obra de ficción. Los personajes, instituciones, marcas y situaciones son inventados o parodiados, y cualquier parecido con la realidad es coincidencia. Las reglas están simplificadas: no es una guía clínica, farmacéutica ni normativa, y no sirve para tomar decisiones reales sobre medicamentos.';
const NOTICE_SENSITIVE='Incluye muerte, suicidio, uso indebido de medicamentos y situaciones de maltrato. Si tú o alguien cercano está pasando por un momento difícil, '+HELPLINE_TEXT.charAt(0).toLowerCase()+HELPLINE_TEXT.slice(1);
const NOTICE_MEDS='Los medicamentos, dosis, plazos y trámites del juego son una simplificación ficticia. Ante cualquier duda real, consulta a un profesional de la salud o a la autoridad sanitaria.';
function noticeModalHtml(first){
 const head=first?'<div class="section-head"><h2>AVISO</h2></div>':'<div class="section-head"><h2>ⓘ AVISO Y CRÉDITOS</h2><button class="smallbtn" data-action="meta-close">✕ CERRAR</button></div>';
 const credits=first?'':'<h3>Créditos</h3><p>Creado por Carlos Sebastián Neira Ibacache.</p><p class="small">Proyecto de ficción sin fines comerciales.</p>';
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Aviso"><div class="modal notice-modal">${head}<h3>Ficción</h3><p>${NOTICE_FICTION}</p><h3>Contenido sensible</h3><p>${NOTICE_SENSITIVE}</p>${credits}${first?'<div class="btn-row">'+btn('ENTIENDO, CONTINUAR','notice-ok','green')+'</div>':''}</div></div>`;
}
const TRAGEDIES={
 casa:{cat:1178,album:'trag-casa',kind:'stolen',drug:'clonazepam2',rxType:'RETENIDA',qty:5,img:'assets/endings/tragedia-casa.webp',alt:'Una casa de noche con luces de ambulancia en la ventana y dos bicicletas apoyadas en la pared',
  quote:'Buenas noches. Vengo por esta receta, es urgente.',issue:'Receta de un folio del talonario denunciado como robado.',
  title:'UNA AMBULANCIA EN LA CALLE',
  text:['Esta mañana la farmacia no abre. Un fiscalizador de SEREMI entra acompañado por la policía.','«La receta que despachó ayer pertenecía a un talonario denunciado como robado. Anoche llegó una ambulancia a una casa del barrio. Una persona no sobrevivió».','Quedas detenido por tu participación en el caso. La farmacia cierra y tu partida termina aquí.']},
 cuarto:{cat:1179,album:'trag-cuarto',kind:'fakeDoctor',drug:'clotiazepam10',rxType:'RETENIDA',qty:4,img:'assets/endings/tragedia-cuarto.webp',alt:'Un cuarto de niño con la cama hecha, un oso de peluche y una mochila sobre la silla',
  quote:'Perdone, ando con apuro. Aquí tiene la receta.',issue:'Receta firmada por un prescriptor que no existe en el registro SIS.',
  title:'LA MOCHILA SOBRE LA SILLA',
  text:['Esta mañana la farmacia no abre. Un fiscalizador de SEREMI entra acompañado por la policía.','«El médico de la receta que despachó ayer no existe. Esos medicamentos llegaron a un cuarto donde nadie los necesitaba, y una familia pasó la noche en un hospital».','Quedas detenido por tu participación en el caso. En una casa del barrio, una mochila sigue sobre una silla. Tu partida termina aquí.']},
 pasillo:{cat:1180,album:'trag-pasillo',kind:'fakeDoctor',drug:'clonazepam05',rxType:'RETENIDA',qty:6,img:'assets/endings/tragedia-pasillo.webp',alt:'Un pasillo de urgencias de noche, con una camilla vacía y una bolsa de farmacia sobre una silla',
  quote:'Joven, ¿me puede despachar esto? Es la receta del doctor.',issue:'Receta firmada por un prescriptor que no existe en el registro SIS.',
  title:'LA CAMILLA VACÍA',
  text:['Esta mañana la farmacia no abre. Un fiscalizador de SEREMI entra acompañado por la policía.','«El médico de la receta que despachó ayer no existe. Anoche ingresó una persona mayor al servicio de urgencias. No logró recuperarse».','Quedas detenido por tu participación en el caso. En un pasillo del hospital queda una camilla vacía. Tu partida termina aquí.']},
 mesa:{cat:1181,album:'trag-mesa',kind:'stolen',drug:'clonazepam2',rxType:'RETENIDA',qty:6,img:'assets/endings/tragedia-mesa.webp',alt:'Una mesa de cocina de noche con un vaso, una caja de medicamentos y un papel doblado',
  quote:'Hola. Vengo por esto.',issue:'Receta de un folio del talonario denunciado como robado.',
  title:'LA MESA DE LA COCINA',
  text:['Esta mañana la farmacia no abre. Un fiscalizador de SEREMI entra acompañado por la policía.','«La receta que despachó ayer venía de un talonario denunciado como robado. Esta madrugada encontraron a alguien en su cocina, ya sin vida».','Quedas detenido por tu participación en el caso. Sobre la mesa quedó un papel doblado que nadie alcanzó a leer. Tu partida termina aquí.']}
};
function ensureTragicPatient(){
 if(!game||game.tutorial||game.gameOver||game.day<TRAGEDY_MIN_DAY)return;
 if(!['briefing','counter','inspect'].includes(game.scene))return;
 game.specialEvents=game.specialEvents||{};
 const se=game.specialEvents;
 if(se.tragicRolledDay===game.day)return;
 se.tragicRolledDay=game.day;
 se.tragicSeen=Array.isArray(se.tragicSeen)?se.tragicSeen:[];
 const left=Object.keys(TRAGEDIES).filter(k=>!se.tragicSeen.includes(k));
 if(!left.length)return;
 // No se acumula con otros golpes del día (strike, clausura, deuda alta).
 if(game.pendingStrike||game.pendingClosure||game.pendingBankrupt||(typeof strikeWindow==='function'&&strikeWindow().length>=2)||game.debt>=BANKRUPT_DEBT*0.6){se.tragicRolledDay=game.day-1;return}
 const sloppy=(game.errors||[]).filter(e=>e&&e.day>=game.day-5).length>=2;
 const streak=(game.okStreak||0)>=15;
 const must=game.day>=(TRAGEDY_GUARANTEE[se.tragicSeen.length]||Infinity);
 const prob=cloverP(TRAGEDY_DAILY_P)*(sloppy?3:streak?1.5:1);
 if(!must&&Math.random()>=prob)return;
 const key=left[Math.floor(Math.random()*left.length)],t=TRAGEDIES[key];
 const patient=makePatient(t.kind,60+left.length);
 applyCatalogIdentity(patient,CAST600[t.cat]);
 Object.assign(patient,{tragedy:key,albumId:t.album,drug:t.drug,rxType:t.rxType,qty:t.qty,quote:t.quote,issue:t.issue,gaveId:true,noDocument:false,idUndercover:false});
 // El paciente trágico es un golpe guionizado: su medicamento tiene que poder despacharse (si no, solo se iría con un «sin stock»).
 if(tracked(t.drug)&&game.stock[t.drug]<t.qty){game.stock[t.drug]=t.qty;if(game.bookStock&&typeof game.bookStock[t.drug]==='number')game.bookStock[t.drug]=Math.max(game.bookStock[t.drug],t.qty)}
 if(t.kind==='stolen'){patient.folio=String(3450+Math.floor(Math.random()*50)).padStart(6,'0');patient.stolenFolioDefect='none'}
 initializeIdentityDocument(patient,game.day);
 initializeForeignPrescriptionId(patient);
 const at=Math.min(game.patients.length,1+Math.floor(Math.random()*Math.max(1,game.patients.length)));
 game.patients.splice(at,0,patient);
 se.tragicSeen.push(key);
 save();
}
function activateTragedyEnding(){
 const c=game?.tragedyConsequence;
 if(!c||game.day<c.due)return false;
 const first=game.gameOverReason!=='tragedia';
 game.gameOver=true;game.gameOverReason='tragedia';game.scene='gameover';
 game.patients=[];game.patientIndex=0;game.patientResult=null;game.pendingGift=null;ui.modal=null;ui.notifyOutcome=null;
 if(first){record(`Día ${game.day}: SEREMI y la policía llegan por la receta falsa ${c.folio} despachada el día ${c.dispensedDay}. Final trágico. El QF es detenido.`);save()}
 return true;
}
function tragedyEndingHtml(){
 const c=game.tragedyConsequence,t=TRAGEDIES[c.key];
 if(!c.step){
  return `<section class="content ending-credits"><div class="paper center"><h2>AVISO DE CONTENIDO</h2><p>El final que sigue trata sobre la muerte de una persona a causa de un medicamento entregado con una receta falsa. No muestra escenas explícitas.</p><p>${TRAGEDY_HELP}</p><p class="mini">Es una situación ficticia con fines narrativos.</p></div></section>${actionbar([['CONTINUAR','tragedy-continue','cream'],['MENÚ PRINCIPAL','menu','dark']])}`;
 }
 return `<section class="content ending-credits"><figure class="ending-pic"><img src="${assetUrl(t.img)}" alt="${escapeText(t.alt)}"></figure><div class="paper center"><h2>${escapeText(t.title)}</h2>${t.text.map(x=>`<p>${escapeText(x)}</p>`).join('')}<p>El químico farmacéutico es guardián de la salud de las personas.</p><p><b>FIN DE LA PARTIDA</b></p>${endingStats()}<p class="mini">${TRAGEDY_HELP}</p><p class="mini">Situación ficticia con fines narrativos.</p></div></section>${actionbar([['NUEVA PARTIDA','new','green'],['MENÚ PRINCIPAL','menu','dark']])}`;
}

// ---------- Robos, seguro y alarma ----------
const UNLOCK_ROBBERY_DAY=9;
const ROBBERY_CHANCE=0.06,ROBBERY_MIN_DAY=UNLOCK_ROBBERY_DAY,ROBBERY_GAP=7,ROBBERY_MIN_CASH=20000,ROBBERY_MIN=5000,ROBBERY_CAP=150000;
const ROBBERY_WARN_CHANCE=0.7,ALARM_WORKS=0.8,POLICY_COVER=0.6,REPORT_CHANCE=0.15;
const INSURANCE={alarm:{name:'Alarma',cost:60000,weekly:6000},policy:{name:'Seguro',cost:80000,weekly:10000}};
function insuranceDue(since){return since>0&&game.day>since&&(game.day-since)%7===0}
function insuranceDueNames(){const o=[];if(insuranceDue(game.insAlarm))o.push('la alarma');if(insuranceDue(game.insPolicy))o.push('el seguro');return o}
function insuranceFeeToday(){return (insuranceDue(game.insAlarm)?INSURANCE.alarm.weekly:0)+(insuranceDue(game.insPolicy)?INSURANCE.policy.weekly:0)}
function planRobbery(){
 game.robberyPlan=null;
 if(game.noRobbery)return;
 const next=game.day+1;
 if(game.gameOver||next<ROBBERY_MIN_DAY||next-(game.lastRobberyDay||0)<ROBBERY_GAP||Math.random()>=ROBBERY_CHANCE)return;
 game.robberyPlan={day:next,pct:0.2+Math.random()*0.4,warned:Math.random()<ROBBERY_WARN_CHANCE};
}
function robberyAmount(cash,pct){return Math.min(cash,ROBBERY_CAP,Math.max(ROBBERY_MIN,Math.round(cash*pct/500)*500))}
function applyRobbery(){
 const plan=game.robberyPlan;game.robberyPlan=null;game.robbery=null;
 if(!plan||plan.day!==game.day||game.tutorial||game.cash<ROBBERY_MIN_CASH)return;
 const amount=robberyAmount(game.cash,plan.pct);
 game.lastRobberyDay=game.day;
 const alarm=Boolean(game.insAlarm)&&Math.random()<ALARM_WORKS;
 if(alarm){
  game.robbery={day:game.day,amount,alarm:true,covered:0,loss:0,insured:Boolean(game.insPolicy),reported:true,recovered:0};
  record('Intentaron robar la farmacia, pero sonó la alarma y los ladrones huyeron sin llevarse nada.');
  achGrant('alarma-sono');
 }else{
  const insured=Boolean(game.insPolicy);
  const covered=insured?Math.round(amount*POLICY_COVER/100)*100:0;
  game.cash-=amount-covered;game.robberyCount=(game.robberyCount||0)+1;
  game.robbery={day:game.day,amount,alarm:false,covered,loss:amount-covered,insured,reported:false,recovered:0,hadAlarm:Boolean(game.insAlarm)};
  changeMood('qf',-10,'Robo en la farmacia');
  record(`Robo en la farmacia: se llevaron ${pesos(amount)}${insured?` y el seguro devolvió ${pesos(covered)}`:''}.`);
  achGrant('robado');
 }
 ui.modal='robbery';
}
function reportRobbery(){
 const r=game.robbery;if(!r||r.reported||r.alarm)return;
 r.reported=true;
 if(Math.random()<REPORT_CHANCE){
  const rec=r.insured?r.loss:Math.round(r.amount*(0.05+Math.random()*0.15)/100)*100;
  r.recovered=Math.min(rec,r.loss);
  game.cash+=r.recovered;r.loss-=r.recovered;
  record(`Los cabos recuperaron ${pesos(r.recovered)} del robo.`);achGrant('cabos-al-rescate');
 }else record('Denunciaste el robo a Carabineros. Por ahora no hay novedades.');
 save();render();
}
function buyInsurance(kind){
 const it=INSURANCE[kind];if(!it||!game||game.tutorial)return;
 const key=kind==='alarm'?'insAlarm':'insPolicy';
 if(game[key]){toast('Ya tienes esa cobertura vigente.');return}
 if(game.cash<it.cost){toast(`Necesitas ${pesos(it.cost)} para contratarla.`);return}
 game.cash-=it.cost;game[key]=game.day;
 record(`Contrataste ${it.name.toLowerCase()}: pago inicial ${pesos(it.cost)} y cuota de ${pesos(it.weekly)} cada 7 días.`);
 achGrant('asegurado');save();render();toast(kind==="alarm"?"Alarma contratada":"Seguro contratado");
}
function cancelInsurance(kind){
 const key=kind==='alarm'?'insAlarm':kind==='policy'?'insPolicy':null;if(!key||!game[key])return;
 game[key]=0;record(`Cancelaste ${INSURANCE[kind].name.toLowerCase()}. No se devuelve el pago inicial.`);save();render();
}
function securityAvailable(){return unlocked('insurance')||game.insAlarm||game.insPolicy||unlocked('safe')||game.hasSafe}
function securityHtml(){
 const insOn=unlocked('insurance')||game.insAlarm||game.insPolicy,safeOn=unlocked('safe')||game.hasSafe;
 const st=[game.insAlarm?'Alarma vigente':'Sin alarma',game.insPolicy?'Seguro vigente':'Sin seguro'].join(' · ');
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Seguridad"><div class="modal ins-modal"><div class="section-head"><h2>SEGURIDAD</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><p class="small">Protege el dinero de la farmacia frente a los robos nocturnos.</p>${insOn?`<div class="paper ins-card"><h3>ALARMA Y SEGURO</h3><p class="small">${st}</p>${btn('ABRIR','insurance','cream')}</div>`:''}${safeOn?`<div class="paper ins-card"><h3>CAJA FUERTE</h3><p class="small">${game.hasSafe?'Guardado: '+pesos(game.safe||0):'Aún no tienes caja fuerte.'}</p>${btn('ABRIR','safe','cream')}</div>`:''}</div></div>`;
}
function insuranceNoticeHtml(){
 const out=[];
 if(game.insLapsed)out.push(`<div class="notice warn"><h3>COBERTURA SUSPENDIDA</h3><p>No alcanzó para la cuota: ${escapeText(game.insLapsed)} quedó sin vigencia. Para recuperarla hay que pagar de nuevo el monto inicial.</p></div>`);
 const plan=game.robberyPlan;
 if(plan&&plan.warned&&plan.day===game.day+1)out.push('<div class="notice warn"><h3>ROBOS EN EL BARRIO</h3><p>Los vecinos comentan que anoche forzaron la cortina de la botillería de la esquina. Conviene cuidar la farmacia.</p></div>');
 return out.join('');
}
function insuranceHtml(){
 const card=(kind,desc)=>{const it=INSURANCE[kind],key=kind==='alarm'?'insAlarm':'insPolicy',on=game[key];
  const next=on?on+7*(Math.floor((game.day-on)/7)+1):0;
  return `<div class="paper ins-card"><h3>${it.name.toUpperCase()}</h3><p>${desc}</p><div class="money-line"><span>Pago inicial</span><strong>${pesos(it.cost)}</strong></div><div class="money-line"><span>Cuota cada 7 días</span><strong>${pesos(it.weekly)}</strong></div>${on?`<p class="small good">Vigente desde el día ${on}. Próxima cuota: día ${next}.</p>${btn('CANCELAR','ins-cancel','amber',`data-kind="${kind}"`)}`:btn('CONTRATAR','ins-buy','green',`data-kind="${kind}"${game.cash<it.cost?' disabled':''}`)}</div>`};
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Seguro y alarma"><div class="modal ins-modal"><div class="section-head"><h2>☂ SEGURO Y ALARMA</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><p class="small">Te cubren ante robos de dinero. No afectan qué tan seguido ocurren. Se paga un monto inicial grande y después una cuota cada 7 días; si un día no alcanza para la cuota, la cobertura se suspende. Dinero disponible: <b>${pesos(game.cash)}</b>.</p>${card('alarm','Si intentan robar, suena la alarma en 8 de cada 10 ocasiones y los ladrones huyen sin llevarse nada.')}${card('policy','Si el robo ocurre, el seguro te devuelve el 60 % de lo robado. Sin deducible.')}<p class="mini">Con ambos, la alarma intenta frenar el robo y, si falla, el seguro cubre el 60 %.</p><div class="btn-row">${btn('VOLVER','close-modal','cream')}</div></div></div>`;
}
const CABO_FAIL=['Cabo Azucarinas anotó la denuncia con lápiz de cera. Cabo Carahue perdió la hoja en el camino de vuelta.','Los cabos recorrieron tres cuadras buscando a los ladrones y volvieron con una sopaipilla. No hay novedades.','Cabo Carahue preguntó si «robo» se escribe con be larga. Dijeron que investigarían.'];
const CABO_WIN=['¡Milagro! Los cabos tropezaron con los ladrones, que se asustaron y soltaron parte del dinero.','Cabo Azucarinas encontró un fajo de billetes en su propio bolsillo y concluyó que el caso estaba resuelto.'];
function robberyHtml(){
 const r=game.robbery;if(!r)return '';
 const head=r.alarm?'¡SONÓ LA ALARMA!':'ROBARON LA FARMACIA';
 const body=r.alarm?`Esta madrugada intentaron forzar la puerta. La alarma sonó, los ladrones huyeron y no se llevaron nada. Iban por ${pesos(r.amount)}.`:`Al abrir encuentras la caja forzada. Se llevaron <b>${pesos(r.amount)}</b>.`;
 const cover=!r.alarm&&r.insured?`<div class="money-line"><span>Seguro (60 %)</span><strong>+${pesos(r.covered)}</strong></div>`:'';
 const net=!r.alarm?`<div class="money-line neg"><span>Pérdida ${r.recovered?'final':'neta'}</span><strong>−${pesos(r.loss)}</strong></div>`:'';
 const result=r.reported&&!r.alarm?(r.recovered?`<div class="notice ok"><p>${escapeText(CABO_WIN[r.day%CABO_WIN.length])} Recuperaste <b>${pesos(r.recovered)}</b>.</p></div>`:`<div class="notice warn"><p>${escapeText(CABO_FAIL[r.day%CABO_FAIL.length])}</p></div>`):'';
 const buttons=r.alarm||r.reported?btn('ENTENDIDO','close-modal','green'):btn('DENUNCIAR A CARABINEROS','robbery-report','blue')+btn('NO DENUNCIAR','close-modal','cream');
 const art=r.alarm?'alarma':r.reported?(r.recovered?'atrapado':'cabos-comiendo'):'robo';
 const alt={alarma:'La alarma suena y los ladrones huyen de la farmacia',robo:'La farmacia con la cortina forzada y los estantes vacíos',atrapado:'Los cabos detienen al ladrón frente a la farmacia',['cabos-comiendo']:'Los cabos comen papas fritas junto a la patrulla'}[art]||'';
 const pic=art?`<img class="robbery-art" src="${assetUrl('assets/robbery/'+art+'.webp')}" alt="${alt}" draggable="false">`:'';
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="${head}"><div class="modal robbery-modal">${pic}<div class="eyebrow">${r.alarm?'¡QUÉ ALIVIO!':'MALA NOTICIA'}</div><h2>${head}</h2><p>${body}</p>${r.alarm?'':`<div class="money-line neg"><span>Robado</span><strong>−${pesos(r.amount)}</strong></div>${cover}${net}`}${result}<p class="small">Dinero disponible: <b>${pesos(game.cash)}</b></p><div class="btn-row">${buttons}</div></div></div>`;
}

// ---------- Economía: deuda, cuentas, caja fuerte y gastos sorpresa ----------
// Curva de aprendizaje: cada mecánica económica entra en una jornada distinta.
const UNLOCK={shop:11,reposicion:5,safe:6,interest:7,insurance:8,robbery:9,pc:10,leak:12,shutter:14,phone:15,fridge:16,mercafarma:20};
const unlocked=k=>Boolean(game&&!game.tutorial&&game.day>=UNLOCK[k]);
const DEBT_INTEREST=0.03,SAFE_PRICE=15000,SAFE_CAP=300000,SURPRISE_CHANCE=0.08,SURPRISE_FIRST_DAY=10,SURPRISE_GAP=4;
const SURPRISES={
 phone:{title:'SE DESCOMPUSO EL TELÉFONO',text:'Amaneció sin tono: el teléfono de la farmacia quedó descompuesto. No podrás llamar a los médicos hasta repararlo en casa.',repair:12000,label:'Teléfono',effect:'Sin teléfono no se puede llamar al médico.'},
 pc:{title:'SE CAYÓ EL COMPUTADOR',text:'El computador se apagó y no vuelve a encender. Sin él no hay registro SIS hasta que lo repares en casa.',repair:18000,label:'Computador',effect:'Sin computador no hay registro SIS.'},
 fridge:{title:'FALLÓ EL REFRIGERADOR',text:'El refrigerador de los medicamentos dejó de enfriar. Mientras siga descompuesto no podrás dispensar medicamentos refrigerados (como las insulinas, la semaglutida o las suspensiones de amoxicilina).',repair:25000,label:'Refrigerador',effect:'Sin refrigerador no se pueden dispensar medicamentos refrigerados.'},
 leak:{title:'GOTERA EN LA BODEGA',text:'Llovió toda la noche y apareció una gotera sobre la bodega. Cada día que siga goteando se mojarán 1 o 2 cajas de algún medicamento. Hay que repararla en casa.',repair:15000,label:'Techo (gotera)',effect:'Mientras haya gotera se mojan cajas de medicamentos cada día.'},
 shutter:{title:'SE TRABÓ LA CORTINA',text:'La cortina metálica se trabó y no pudiste abrirla completa. La gente cree que la farmacia está cerrada: hoy vendrá la mitad de los pacientes, y seguirá así hasta que la repares en casa.',repair:9000,label:'Cortina',effect:'Con la cortina trabada solo viene la mitad de los pacientes.'}
};
function monthlyBills(){
 const r=(lo,hi)=>Math.round((lo+Math.random()*(hi-lo))/500)*500;
 return [['Cuenta de luz',r(12000,22000)],['Cuenta de agua',r(6000,12000)],['Cuenta de gas',r(8000,16000)]];
}
function spendOrDebt(amount){const paid=Math.min(game.cash,amount);game.cash-=paid;game.debt+=amount-paid;return paid}
function fridgeBlocked(p){return Boolean(game&&!game.tutorial&&game.repairs?.fridge&&p&&DRUGS[p.drug]?.refrigerated)}
function leakDamage(){
 const pool=CONTROLLED_IDS.filter(k=>(game.stock[k]||0)>0);
 if(!pool.length)return [];
 const k=pool[Math.floor(Math.random()*pool.length)],n=Math.min(game.stock[k],1+Math.floor(Math.random()*2));
 game.stock[k]-=n;
 // La pérdida física queda pendiente de anotarse en el libro de control al cierre del turno.
 game.dispatches.push({day:game.day,drug:k,qty:n,folio:null,rxFolio:'MERMA',patient:'Merma por gotera',posted:false,merma:true});
 record(`La gotera mojó ${n} caja(s) de ${drugName(k)}: quedaron inutilizables. Anótalo en el libro al cerrar el turno.`);
 return [[k,n]];
}
function ongoingLeak(){
 if(game.tutorial||!game.repairs?.leak)return;
 const dmg=leakDamage();if(!dmg.length)return;
 game.surprise={kind:'leak',day:game.day,ongoing:true,damage:dmg};
 if(!ui.modal)ui.modal='surprise';else toast('La gotera sigue mojando cajas.');
}
function applySurprise(){
 if(game.tutorial||game.gameOver||game.surprise||game.day<SURPRISE_FIRST_DAY||game.robbery||game.day-(game.lastSurpriseDay||0)<SURPRISE_GAP||Math.random()>=SURPRISE_CHANCE)return;
 const pool=Object.keys(SURPRISES).filter(k=>{if(game.repairs?.[k])return false;if(k==='phone'&&Math.abs(game.day-PHONE_BROKEN_DAY)<=1)return false;if(!unlocked(k))return false;return true});
 if(!pool.length)return;
 const kind=pool[Math.floor(Math.random()*pool.length)],e=SURPRISES[kind];
 // Una mejora comprada en la tienda hace que esa falla se manifieste mucho menos (no la elimina).
 if(game.upgrades?.[kind]&&Math.random()<UPGRADE_BLOCK)return;
 game.lastSurpriseDay=game.day;game.repairs[kind]=true;game.failSeen=game.failSeen||{};game.failSeen[kind]=true;
 record(`${e.title}. Reparación: ${pesos(e.repair)}.`);
 game.surprise={kind,day:game.day,damage:kind==='leak'?leakDamage():[]};
 ui.modal='surprise';
}
const SURPRISE_ART={pc:'sorpresas',fridge:'refri',leak:'gotera',shutter:'cortina',phone:'telefono'};
function surpriseHtml(){
 const sp=game.surprise,e=sp&&SURPRISES[sp.kind];if(!e)return '';
 const dmg=(sp.damage||[]).map(([k,n])=>`<div class="money-line neg"><span>Se mojaron ${n} caja(s) de ${escapeText(drugName(k))}</span><strong>pérdida</strong></div>`).join('');
 const text=sp.ongoing?'La gotera de la bodega sigue sin repararse y esta noche volvió a mojar las cajas.':e.text;
 const title=sp.ongoing?'LA GOTERA SIGUE':e.title;
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="${title}"><div class="modal intro-pic-modal">${SURPRISE_ART[sp.kind]?`<img class="intro-pic" src="${assetUrl('assets/intros/'+SURPRISE_ART[sp.kind]+'.webp')}" alt="">`:''}<div class="eyebrow">GASTO SORPRESA</div><h2>${title}</h2><p>${text}</p>${dmg}<div class="money-line neg"><span>Reparación (en casa)</span><strong>${pesos(e.repair)}</strong></div>${dmg?'<p class="small">Las cajas mojadas se anotan como pérdida en el libro de control al cerrar el turno.</p>':''}<p class="small">Dinero disponible: <b>${pesos(game.cash)}</b></p><div class="btn-row">${btn('ENTENDIDO','close-modal','green')}</div></div></div>`;
}
function pendingRepairs(){return Object.keys(SURPRISES).filter(k=>game.repairs?.[k])}
function repairButton(){const n=pendingRepairs().length;return n?[[`REPARACIONES (${n})`,'repairs','amber']]:[]}
function repairItem(kind){
 const e=SURPRISES[kind];if(!e||!game.repairs?.[kind])return;
 if(game.cash<e.repair){toast(`Necesitas ${pesos(e.repair)} para repararlo.`);return}
 game.cash-=e.repair;game.repairs[kind]=false;record(`Reparaste: ${e.label.toLowerCase()} (${pesos(e.repair)}).`);
 if(!pendingRepairs().length)ui.modal=null;save();render();toast(`${e.label} reparado`);
}
function repairsHtml(){
 const rows=pendingRepairs().map(k=>{const e=SURPRISES[k];return `<div class="paper ins-card"><h3>${e.label.toUpperCase()} · A REPARAR</h3><p>${e.effect}</p><div class="money-line"><span>Costo de reparación</span><strong>${pesos(e.repair)}</strong></div>${btn('REPARAR','repair','green',`data-kind="${k}"${game.cash<e.repair?' disabled':''}`)}</div>`}).join('');
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Reparaciones"><div class="modal ins-modal"><div class="section-head"><h2>🔧 REPARACIONES</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><p class="small">Dinero disponible: <b>${pesos(game.cash)}</b>. Lo que no repares seguirá fallando mañana.</p>${rows||'<p>No hay nada que reparar.</p>'}<div class="btn-row">${btn('VOLVER','close-modal','cream')}</div></div></div>`;
}
function buySafe(){
 if(game.hasSafe||game.tutorial)return;
 if(game.cash<SAFE_PRICE){toast(`Necesitas ${pesos(SAFE_PRICE)} para comprar la caja fuerte.`);return}
 game.cash-=SAFE_PRICE;game.hasSafe=true;record(`Compraste una caja fuerte para la casa (${pesos(SAFE_PRICE)}).`);save();render();toast('Caja fuerte instalada');
}


// Galería de DNIs admisibles (ventana emergente con flechas).
const DNI_GALLERY=[['cl','Chile','Cédula de identidad chilena. Es la que debe coincidir con el RUT de la receta.'],['es','España','DNI español (Reino de España). Trae su propio número y la fecha de vencimiento.'],['no','Noruega','Carnet noruego. Lo presenta el Príncipe Egg; se acepta como identificación extranjera.'],['ve','Venezuela','Cédula venezolana.'],['ht','Haití','Documento de identidad haitiano.'],['ar','Argentina','DNI argentino.'],['pe','Perú','DNI peruano.'],['bo','Bolivia','Cédula boliviana.'],['cn','China','Documento de identidad chino.'],['it','Italia','Carta d\'identità italiana.'],['de','Alemania','Personalausweis alemán.'],['br','Brasil','Documento de identidad brasileño.'],['us','Estados Unidos','Documento de identidad estadounidense.'],['co','Colombia','Cédula colombiana.'],['ec','Ecuador','Cédula ecuatoriana.']];
function dniGalleryHtml(){
 const n=DNI_GALLERY.length,i=((ui.dniIndex||0)%n+n)%n,[c,name,note]=DNI_GALLERY[i];
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="DNIs admisibles"><div class="modal dni-gallery"><div class="section-head"><h2>▤ DNIS ADMISIBLES</h2><button class="smallbtn" data-action="dni-close">✕ CERRAR</button></div><div class="dni-stage"><button class="btn cream dni-arrow" data-action="dni-prev" aria-label="Anterior">‹</button><figure><img src="${assetUrl('assets/idcards/'+c+'.webp')}" alt="Modelo de carnet de ${escapeText(name)}"><figcaption><b>${escapeText(name)}</b><br>${escapeText(note)}</figcaption></figure><button class="btn cream dni-arrow" data-action="dni-next" aria-label="Siguiente">›</button></div><p class="tiny muted dni-count">${i+1} / ${n}</p></div></div>`;
}
// ---------- Tienda en línea (MercaFarma.cl) ----------
const SHOP_UPGRADES=[
 {id:'pc',img:'assets/shop/pc.webp',name:'Computador nuevo',price:50000,desc:'Equipo más robusto: la falla del computador es 75 % menos probable. Si hoy está roto, queda instalado el nuevo.'},
 {id:'leak',img:'assets/shop/leak.webp',name:'Techo reforzado',price:45000,desc:'Impermeabilizan la bodega: las goteras son 75 % menos probables (el pato se queda sin charco, casi siempre).'},
 {id:'shutter',img:'assets/shop/shutter.webp',name:'Cortina nueva',price:30000,desc:'Cortina metálica engrasada: se traba 75 % menos.'},
 {id:'phone',img:'assets/shop/phone.webp',name:'Teléfono antigolpes',price:25000,desc:'Resiste gatos, tazas y golpes: se descompone 75 % menos.'},
 {id:'fridge',img:'assets/shop/fridge.webp',name:'Refrigerador industrial',price:60000,desc:'Sin ruido de ballena: el refrigerador falla 75 % menos.'}
];
const SHOP_ITEMS=[
 {id:'caramelo',item:'Caramelo 1/4 hora',effect:'sweet',price:60,desc:'QF +4 / Charlitos +5'},
 {id:'tableton',item:'Tabletón Funa',effect:'sweet',price:300,desc:'QF +8 / Charlitos +10'},
 {id:'chocolate',item:'Chocolate artesanal',effect:'sweet',price:2500,desc:'QF +12 / Charlitos +15'},
 {id:'bagoncito',item:'Bagoncito',effect:'sweet',price:9000,desc:'QF +20 / Charlitos +20'},
 {id:'tela',item:CLEAN_CLOTH,effect:'sin uso',price:500,desc:'Para limpiar lo que haga falta'},
 {id:'trebol',item:'Trébol de 4 hojas',effect:'clover',price:15000,max:1,desc:'Amuleto: durante 3 jornadas los personajes especiales al azar son 50 % más probables'}
];
const SHOP_DAILY_MAX=3;
const UPGRADE_BLOCK=0.75;
// 1.9.222: las mejoras se pueden comprar en cualquier momento, incluso antes de que ocurra la falla.
const failureSeen=k=>Boolean(game);
function shopBuy(kind,id){
 if(!game||game.tutorial||!unlocked('shop'))return;
 if(game.shopBought?.day!==game.day)game.shopBought={day:game.day};
 if(kind==='up'){
  const u=SHOP_UPGRADES.find(x=>x.id===id);if(!u||!unlocked(u.id)||!failureSeen(u.id))return;
  game.upgrades=game.upgrades||{};if(game.upgrades[u.id]){toast('Ya compraste ese producto.');return}
  if(game.cash<u.price){toast(`Necesitas ${pesos(u.price)}.`);return}
  game.cash-=u.price;game.upgrades[u.id]=true;if(game.repairs)game.repairs[u.id]=false;
  record(`Compraste en MercaFarma.cl: ${u.name} (${pesos(u.price)}).`);
  toast(`${u.name} comprado`);
 }else{
  const it=SHOP_ITEMS.find(x=>x.id===id);if(!it)return;
  if((game.shopBought[id]||0)>=(it.max||SHOP_DAILY_MAX)){toast(`Máximo ${it.max||SHOP_DAILY_MAX} por día de este producto.`);return}
  if(game.cash<it.price){toast(`Necesitas ${pesos(it.price)}.`);return}
  game.cash-=it.price;game.shopBought[id]=(game.shopBought[id]||0)+1;
  game.gifts=game.gifts||[];game.gifts.push({item:it.item,effect:it.effect,day:game.day,used:false});
  record(`Compraste en MercaFarma.cl: ${it.item} (${pesos(it.price)}).`);
  toast(`${it.item} agregado al inventario`);
 }
 save();render();
}
function shopHtml(){
 const tab=ui.shopTab==='obj'?'obj':(ui.shopTab==='ped'&&mfOrdering()?'ped':'up');
 const bought=(game.shopBought?.day===game.day?game.shopBought:{});
 const ups=SHOP_UPGRADES.filter(u=>(unlocked(u.id)&&failureSeen(u.id))||game.upgrades?.[u.id]).map(u=>{const own=game.upgrades?.[u.id];return `<div class="paper shop-card">${u.img?`<img class="shop-pic" src="${assetUrl(u.img)}" alt="" draggable="false">`:''}<div class="shop-info"><h3>${escapeText(u.name)}</h3><p class="small">${escapeText(u.desc)}</p></div><div class="shop-buy"><strong>${pesos(u.price)}</strong>${own?'<span class="tag-ok">COMPRADO</span>':btn('COMPRAR','shop-buy','green',`data-kind="up" data-id="${u.id}"${game.cash<u.price?' disabled':''}`)}</div></div>`}).join('')||'<p class="small">Por ahora no hay mejoras para tu farmacia. Cuando algo se descomponga por primera vez, aparecerá aquí su mejora.</p>';
 const objs=SHOP_ITEMS.map(it=>{const n=bought[it.id]||0;return `<div class="paper shop-card">${giftSprite(it).replace('gift-sprite','gift-sprite shop-pic')}<div class="shop-info"><h3>${escapeText(it.item)}</h3><p class="small">${escapeText(it.desc)} · hoy ${n}/${it.max||SHOP_DAILY_MAX}</p></div><div class="shop-buy"><strong>${pesos(it.price)}</strong>${btn('COMPRAR','shop-buy','green',`data-kind="obj" data-id="${it.id}"${game.cash<it.price||n>=(it.max||SHOP_DAILY_MAX)?' disabled':''}`)}</div></div>`}).join('');
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="MercaFarma.cl"><div class="modal shop-modal"><div class="shop-bar"><span class="shop-dots">● ● ●</span><span class="shop-url">🔒 https://www.mercafarma.cl</span><button class="smallbtn" data-action="close-modal">✕</button></div><div class="shop-head"><img class="shop-banner" src="${assetUrl('assets/shop/banner.webp')}" alt="MercaFarma.cl · Hasta lo que no sabías que necesitabas"><p class="tiny muted">Objetos y mejoras: despacho inmediato (el repartidor es el sobrino de alguien).${mfOrdering()?' Medicamentos: llegan a la jornada siguiente.':''}</p></div><div class="money-line"><span>Efectivo disponible</span><strong>${pesos(game.cash)}</strong></div><div class="tabs"><button class="tab ${tab==='up'?'active':''}" data-action="shop-tab" data-tab="up">MEJORAS</button><button class="tab ${tab==='obj'?'active':''}" data-action="shop-tab" data-tab="obj">OBJETOS</button>${mfOrdering()?`<button class="tab ${tab==='ped'?'active':''}" data-action="shop-tab" data-tab="ped">PEDIDOS${(game.orders||[]).length?' ('+(game.orders||[]).length+')':''}</button>`:''}</div>${tab==='up'?ups:tab==='obj'?objs:mfHtml()}<div class="btn-row">${btn('SALIR DE LA TIENDA','close-modal','cream')}</div></div></div>`;
}
// ---------- Pedidos de medicamentos por MercaFarma.cl ----------
const MF_ORDER_FROM=19,MF_SHIPPING=1500,MF_ERROR_P=0.25,MF_MAX_QTY=10,MF_MAX_LINES=8,MF_LIST_MAX=30;
const mfOrdering=()=>Boolean(game&&!game.tutorial&&game.day>=MF_ORDER_FROM);
const mfNorm=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function mfPrice(k){return Math.max(50,Math.round(commissionFor(k)*MF_COST_RATIO/50)*50)}
function mfCartLines(){return Object.entries(game.mfCart||{}).filter(([k,q])=>DRUGS[k]&&q>0)}
function mfCartTotal(){const l=mfCartLines();return l.length?MF_SHIPPING+l.reduce((a,[k,q])=>a+mfPrice(k)*q,0):0}
function mfAdd(k,n){
 if(!mfOrdering()||!DRUGS[k])return;
 game.mfCart=game.mfCart||{};
 const cur=game.mfCart[k]||0;
 if(!cur&&n>0&&mfCartLines().length>=MF_MAX_LINES){toast(`Máximo ${MF_MAX_LINES} productos distintos por pedido.`);return}
 const nx=Math.max(0,Math.min(MF_MAX_QTY,cur+n));
 if(nx)game.mfCart[k]=nx;else delete game.mfCart[k];
 save();
}
function mfCheckout(){
 if(!mfOrdering())return;
 const lines=mfCartLines();
 if(!lines.length){toast('El carrito está vacío.');return}
 const total=mfCartTotal();
 if(game.cash<total){toast(`Necesitas ${pesos(total)}.`);return}
 game.cash-=total;
 game.orderSeq=(game.orderSeq||0)+1;
 const id='MF-'+(1000+game.orderSeq);
 game.orders=game.orders||[];
 game.orders.push({id,due:game.day+1,total,lines:lines.map(([drug,qty])=>({drug,qty}))});
 game.mfCart={};
 record(`Pedido ${id} en MercaFarma.cl: ${lines.length} producto(s), ${pesos(total)}. Llega en la jornada siguiente.`);
 toast(`Pedido ${id} realizado. Llega mañana.`);
 save();render();
}
// 1.9.222: el pedido llega TODO en una sola caja, con una sola guía (varias líneas). Si el pedido es de un único
// producto, la caja puede traer un error (faltan, sobran, otro producto o dañada); en pedidos mixtos llega completo.
function mfNextDelivery(){
 const o=(game.orders||[]).find(x=>x.due<=game.day&&x.lines.length);
 if(!o)return null;
 const rows=o.lines.splice(0,o.lines.length);
 game.orders=game.orders.filter(x=>x!==o);
 o.seq=(o.seq||0)+1;
 if(rows.length>1){
  const lines=rows.map(r=>({drug:r.drug,expected:r.qty}));
  const total=lines.reduce((a,r)=>a+r.expected,0);
  return withPackItems({id:`${o.id}`,regular:false,mf:true,name:'MercaFarma.cl',drug:lines[0].drug,lines,expected:total,actual:total,kind:'multi',laboratory:'Mixto',reported:false,boxes:total});
 }
 const row=rows[0];
 const q=row.qty;let kind='correct',actual=q;
 if(Math.random()<MF_ERROR_P){
  const kinds=q>=2?['missing','surplus','wrong','damaged']:['surplus','wrong','damaged'];
  kind=kinds[Math.floor(Math.random()*kinds.length)];
  if(kind==='missing')actual=q-1-(q>=4&&Math.random()<0.4?1:0);
  else if(kind==='surplus')actual=q+1;
 }
 return withPackItems({id:`${o.id}`,regular:false,mf:true,name:'MercaFarma.cl',drug:row.drug,expected:q,actual,kind,laboratory:'Mixto',reported:false,boxes:actual});
}
// ---------- Tutorial guiado de pedidos (se abre desde el aviso de MercaFarma o el Manual) ----------
const MF_GUIDE=[
 ['BIENVENIDO A MERCAFARMA.CL','Aquí se piden los medicamentos cuando se acaban. Esto es una práctica: nada de lo que hagas afecta tu partida. Estás en la pestaña PEDIDOS.'],
 ['1 · RECOMENDADOS','Los productos marcados con ⚠ son los que se están acabando (los que más vendes). Si un paciente con receta válida se va sin su medicamento por falta de stock, recibes un strike.'],
 ['2 · ARMA EL PEDIDO','Pulsa AGREGAR LO QUE FALTA, o usa + y − en cada producto (hasta 8 productos distintos y 10 cajas de cada uno).'],
 ['3 · REVISA EL CARRITO','Abajo ves el total. Cada caja cuesta cerca del 40 % de lo que te pagan por despacharla, más $1.500 de despacho por pedido. Ajusta con + y − si quieres.'],
 ['4 · PAGA','Pulsa PAGAR Y PEDIR. El dinero sale de tu caja al tiro.'],
 ['5 · LISTO','Todo el pedido llega junto, en una sola caja y con una sola guía, a la jornada siguiente. Ábrela, compara la guía con las cajas y reporta si faltan, sobran, llegó otro producto o viene dañada. Si no pides nada, ese día no llega entrega.']];
function startMfTutorial(){
 const back=JSON.parse(JSON.stringify(game));
 game=newState();game.day=20;game.scene='home';game.cash=60000;game.sisIntroSeen=true;
 game.stock.losartan=1;game.stock.metformin=2;
 game.simpleDispenses=[{day:19,drug:'losartan',qty:4},{day:18,drug:'losartan',qty:3},{day:19,drug:'metformin',qty:3},{day:17,drug:'metformin',qty:2}];
 game.mfTutorial={returnState:back,step:0};
 ui.modal='shop';ui.shopTab='ped';ui.mfGroup=undefined;ui.mfQuery='';ui.topOpen=false;render();
}
function finishMfTutorial(done){
 const back=game.mfTutorial.returnState;
 if(done||game.mfTutorial.step>=5){const m=meta();m.tutorial=m.tutorial||{};m.tutorial.mercafarma=true;metaSave()}
 game=back;ui.modal=null;ui.shopTab='up';ui.mfCart=null;save();render();
}
function mfGuideHtml(){
 const g=game.mfTutorial;if(!g)return '';
 if(g.step===2&&mfCartLines().length)g.step=3;
 if(g.step===4&&(game.orders||[]).length)g.step=5;
 const i=Math.min(g.step,MF_GUIDE.length-1),[t,x]=MF_GUIDE[i];
 const nav=i===5?btn('TERMINAR TUTORIAL','mf-guide-end','green'):(i===2||i===4)?'':btn('SIGUIENTE','mf-guide-next','green');
 return `<div class="notice mf-guide" role="status"><b>TUTORIAL · ${i+1}/${MF_GUIDE.length} · ${t}</b><p>${x}</p><div class="btn-row">${nav}${i<5?btn('SALIR DEL TUTORIAL','close-modal','cream'):''}</div></div>`;
}
function shopLabel(){if(!mfOrdering())return 'TIENDA EN LÍNEA';const n=lowStockList().length;return n?`TIENDA EN LÍNEA ⚠ PEDIR (${n})`:'TIENDA EN LÍNEA'}
function mfSuggest(){
 if(!mfOrdering())return 0;
 game.mfCart=game.mfCart||{};
 let added=0;
 for(const x of lowStockList()){
  if(mfCartLines().length>=MF_MAX_LINES&&!game.mfCart[x.k])break;
  const q=Math.min(MF_MAX_QTY,x.need);
  if(q>0&&q>(game.mfCart[x.k]||0)){game.mfCart[x.k]=q;added++}
 }
 save();
 return added;
}
function mfHtml(){
 const q=mfNorm(ui.mfQuery).trim(),g=ui.mfGroup===undefined?'__rec':ui.mfGroup;
 const groups=[...new Set(Object.values(DRUGS).map(d=>d.group))].sort();
 const sales=salesMap(7),low=lowStockList(),lowSet=new Set(low.map(x=>x.k)),inc=pendingIncoming();
 let keys;
 if(g==='__rec'&&!q)keys=low.map(x=>x.k);
 else keys=Object.keys(DRUGS).filter(k=>{const d=DRUGS[k];if(g&&g!=='__rec'&&d.group!==g)return false;return !q||mfNorm(drugName(k)+' '+d.pack).includes(q)}).sort((a,b)=>(sales[b]||0)-(sales[a]||0)||mfNorm(drugName(a)).localeCompare(mfNorm(drugName(b))));
 const shown=keys.slice(0,MF_LIST_MAX);
 const cart=game.mfCart||{};
 const rows=shown.map(k=>{const d=DRUGS[k],n=cart[k]||0,sold=sales[k]||0,warn=lowSet.has(k);return `<div class="paper shop-card mf-row${warn?' mf-low':''}"><div class="shop-info"><h3>${warn?'⚠ ':''}${escapeText(drugName(k))}</h3><p class="small">${escapeText(d.pack)} · en bodega: <b>${game.stock[k]||0}</b>${inc[k]?` (+${inc[k]} en camino)`:''} · vendidas en 7 jornadas: <b>${sold}</b>${d.refrigerated?' · ❄ refrigerado':''}${d.book?' · controlado':''} · ${pesos(mfPrice(k))}/caja</p></div><div class="mf-qty"><button class="smallbtn" data-action="mf-sub" data-id="${k}" ${n?'':'disabled'} aria-label="Quitar una caja">−</button><b>${n}</b><button class="smallbtn" data-action="mf-add" data-id="${k}" ${n>=MF_MAX_QTY?'disabled':''} aria-label="Agregar una caja">+</button></div></div>`}).join('')||(g==='__rec'&&!q?'<p class="small">✔ Por ahora no se está acabando nada. Cuando algo baje de lo que vendes en unas 2 jornadas, aparecerá aquí.</p>':'<p class="small">No hay medicamentos que coincidan con la búsqueda.</p>');
 const lines=mfCartLines(),total=mfCartTotal();
 const pend=(game.orders||[]).map(o=>`<p class="small">📦 <b>${escapeText(o.id)}</b> · llega en la jornada ${o.due} · ${o.lines.map(l=>`${escapeText(drugName(l.drug))} ×${l.qty}`).join(', ')}</p>`).join('');
 const help=!(game.orderSeq>0)?`<div class="notice"><b>CÓMO PEDIR (primera vez)</b><p class="small">1) Mira la lista <b>RECOMENDADOS</b>: son los que se están acabando (los que más vendes). 2) Pulsa <b>AGREGAR LO QUE FALTA</b> o usa + y − en cada uno. 3) Revisa tu pedido abajo y pulsa <b>PAGAR Y PEDIR</b>. La caja llega en la jornada siguiente. Pide cuando te quede stock para unas 2 jornadas: si un paciente con la receta en regla se va sin su medicamento, es un <b>strike</b> (4 en 5 jornadas = clausura).</p><div class="btn-row">${btn('VER TUTORIAL','mf-tutorial','cream')}</div></div>`:'';
 const chip=(label,val)=>`<button class="tab ${g===val?'active':''}" data-action="mf-group" data-g="${escapeText(val)}">${label}</button>`;
 return `${mfGuideHtml()}${game.mfTutorial?'':help}<p class="small">Pides hoy y la caja llega a la <b>jornada siguiente</b>, todo junto en una sola caja y con una sola guía (revisa antes de ingresar). Despacho: ${pesos(MF_SHIPPING)} por pedido.</p>${pend?`<div class="paper mf-pending"><h3>EN CAMINO</h3>${pend}</div>`:''}<div class="btn-row">${btn(`AGREGAR LO QUE FALTA${low.length?` (${low.length})`:''}`,'mf-suggest','green',low.length?'':'disabled')}</div><div class="mf-search"><input class="field" id="mf-search" type="search" placeholder="Buscar medicamento…" value="${escapeText(ui.mfQuery||'')}" aria-label="Buscar medicamento">${btn('BUSCAR','mf-search','cream')}</div><div class="mf-chips">${chip('⚠ RECOMENDADOS','__rec')}${chip('TODOS','')}${groups.map((x,i)=>chip(escapeText(x),x)).join('')}</div>${rows}${keys.length>MF_LIST_MAX?`<p class="tiny muted">Mostrando ${MF_LIST_MAX} de ${keys.length}. Afina la búsqueda o elige un grupo.</p>`:''}<div class="paper mf-cart"><h3>🛒 TU PEDIDO</h3>${lines.length?lines.map(([k,n])=>`<p class="small">${escapeText(drugName(k))} ×${n} · ${pesos(mfPrice(k)*n)}</p>`).join('')+`<p class="small">Despacho · ${pesos(MF_SHIPPING)}</p>`:'<p class="small">Aún no agregas nada.</p>'}</div><div class="mf-bar"><span>${lines.length?`${lines.length} producto(s) · <b>${pesos(total)}</b>${game.cash<total?' · te falta efectivo':''}`:'Carrito vacío'}</span><span class="mf-bar-btns">${btn('VACIAR','mf-clear','cream',lines.length?'':'disabled')}${btn('PAGAR Y PEDIR','mf-checkout','green',lines.length&&game.cash>=total?'':'disabled')}</span></div>`;
}
// ---------- Existencias, comisión, clausura y quiebra (jornada 20 en adelante) ----------
const WAGE_BASE=32000,COMMISSION_CAP=30000,COMM_OTHER=500;
const COMM_VALUES={generico:1000,comun:2000,alto:4000,controlado:6500,especial:8000};
const MF_COST_RATIO=0.4;
const SIMPLE_START_STOCK=3,POPULAR_START_STOCK=8,POPULAR_DRUGS=['losartan','metformin','carvedilol_25_mg_comprimidos','amoxicillin'];
const STOCK_STRIKES_MAX=5,STOCK_STRIKE_WINDOW=5,BANKRUPT_DEBT=300000;
const baseWage=()=>unlocked('mercafarma')?WAGE_BASE:40000;
const tracked=k=>{const d=DRUGS[k];return Boolean(d&&(d.stockControl||d.exclusive||(game&&!game.tutorial&&game.day>=UNLOCK.mercafarma)))};
function commTier(k){
 const d=DRUGS[k];if(!d)return 'comun';
 if(d.exclusive||(d.refrigerated&&!/^amoxi/.test(k)))return 'especial';
 if(d.book)return 'controlado';
 if(d.refrigerated)return 'alto';
 if(/^(sitagliptina|empagliflozina|rosuvastatina|etoricoxib|esomeprazol|fexofenadina|bilastina|budesonida|trimebutina|drospirenona|desogestrel|clopidogrel|valsartan|quetiapina|itraconazol|terbinafina|celecoxib|claritromicina|levonorgestrel)/.test(k))return 'alto';
 if(/^(losartan|enalapril|hidroclorotiazida|furosemida|espironolactona|propranolol|atenolol|glibenclamida|prednisona|dexametasona|diclofenaco|meloxicam|ciclobenzaprina|mebendazol|albendazol|fluconazol|doxiciclina|aciclovir|metronidazol|metformin|amoxicillin|amoxicilina_(250|500|875)|cefadroxilo)/.test(k))return 'generico';
 return 'comun';
}
const commissionFor=k=>COMM_VALUES[commTier(k)];
const TIER_NAMES={generico:'Genérico',comun:'Común',alto:'Alto costo',controlado:'Controlado',especial:'Especial (refrigerado)'};
function addCommission(amount,p){if(!(amount>0))return;game.dayCommission=(game.dayCommission||0)+amount;game.commissionLog=game.commissionLog||[];}
function ensureTrackedStock(){
 if(!game||game.tutorial||game.trackedInit||game.day<UNLOCK.mercafarma)return;
 for(const k of Object.keys(DRUGS)){const d=DRUGS[k];if(d.book||d.exclusive)continue;game.stock[k]=POPULAR_DRUGS.includes(k)?POPULAR_START_STOCK:SIMPLE_START_STOCK}
 game.trackedInit=true;
 record('Inventario inicial del surtido general repartido en la bodega: 3 cajas por producto y 8 de los más pedidos.');
}
function salesMap(n=7){
 const lo=game.day-n,m={};
 for(const x of game.dispatches||[])if(x.day>lo&&!x.merma)m[x.drug]=(m[x.drug]||0)+(x.qty||1);
 for(const x of game.simpleDispenses||[])if(x.day>lo)m[x.drug]=(m[x.drug]||0)+(x.qty||1);
 return m;
}
function pendingIncoming(){const m={};for(const o of game.orders||[])for(const l of o.lines)m[l.drug]=(m[l.drug]||0)+l.qty;return m}
// Medicamentos que se están acabando: stock menor a lo que se vende en unas 2 jornadas.
function lowStockList(){
 if(!game||!unlocked('mercafarma'))return [];
 const sales=salesMap(7),inc=pendingIncoming();
 const out=[];
 for(const k of Object.keys(DRUGS)){
  const sold=sales[k]||0,avg=sold/Math.max(1,Math.min(7,game.day-1)),have=(game.stock[k]||0)+(inc[k]||0);
  if(!tracked(k))continue;
  if((sold>0&&have<=Math.ceil(avg*2)+1)||(DRUGS[k].book&&have<=2))out.push({k,have,avg,need:Math.max(1,Math.ceil(avg*3)+1-have)});
 }
 return out.sort((a,b)=>a.have/(a.avg||0.1)-b.have/(b.avg||0.1));
}
// ---- Strikes por falta de stock ----
const strikeWindow=()=>(game.stockStrikes||[]).filter(x=>x.day>game.day-STOCK_STRIKE_WINDOW);
function registerStockStrike(p){
 game.stockStrikes=game.stockStrikes||[];
 game.stockStrikes.push({day:game.day,drug:p.drug});
 const n=strikeWindow().length;
 record(`Strike por falta de stock (${n}/${STOCK_STRIKES_MAX} en ${STOCK_STRIKE_WINDOW} jornadas): receta válida de ${drugName(p.drug)} devuelta sin existencias.`);
 if(n>=STOCK_STRIKES_MAX){game.pendingClosure=true}
 else game.pendingStrike={n,drug:p.drug};
}
function strikeHtml(){
 const st=game.pendingStrike||{n:strikeWindow().length,drug:''},n=st.n,left=STOCK_STRIKES_MAX-n;
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Aviso por falta de stock"><div class="modal ins-modal strike-modal"><div class="strike-icon" aria-hidden="true">⚠</div><h2>FALTA DE STOCK · STRIKE ${n}/${STOCK_STRIKES_MAX}</h2><p>El paciente tenía la receta en regla, pero no había <b>${escapeText(drugName(st.drug))}</b> en la bodega y se fue sin su medicamento.</p><p>Si acumulas <b>${STOCK_STRIKES_MAX} casos así en ${STOCK_STRIKE_WINDOW} jornadas</b>, la SEREMI clausura la farmacia por poner en riesgo la salud de la gente. ${left===1?'<b>Una más y se acaba el juego.</b>':`Te quedan ${left} antes de la clausura.`}</p>${n===1?'<p><b>Es tu primer aviso:</b> todavía no pasa nada grave, pero conviene pedir stock hoy mismo.</p>':''}<p class="small">Los strikes duran ${STOCK_STRIKE_WINDOW} jornadas. Pide hoy mismo en <b>TIENDA EN LÍNEA → PEDIDOS</b> (botón «AGREGAR LO QUE FALTA»): la caja llega mañana. Si la receta tiene algún error, devolverla o denunciarla no cuenta como strike.</p><div class="btn-row">${btn('ENTENDIDO','strike-ok','green')}</div></div></div>`;
}
function activateEndings(){
 if(!game||game.tutorial||game.gameOver)return;
 if(game.pendingClosure){game.gameOver=true;game.gameOverReason='clausura-stock';game.scene='gameover';game.pendingStrike=null;ui.modal=null;game.patients=[];game.patientIndex=0;game.patientResult=null;record(`Día ${game.day}: la SEREMI clausura la farmacia por falta reiterada de stock. Final de la partida.`);save();return}
 if(game.pendingBankrupt){game.gameOver=true;game.gameOverReason='quiebra';game.scene='gameover';ui.modal=null;game.patients=[];game.patientIndex=0;game.patientResult=null;record(`Día ${game.day}: la deuda (${pesos(game.debt)}) supera el límite. Embargo y cierre. Final de la partida.`);save();return}
 if(game.pendingMoodEnd){const who=game.pendingMoodEnd;game.gameOver=true;game.gameOverReason=who==='carlitos'?'animo-carlitos':'animo-qf';game.scene='gameover';game.pendingStrike=null;ui.modal=null;game.patients=[];game.patientIndex=0;game.patientResult=null;record(who==='carlitos'?`Día ${game.day}: el ánimo de Charlitos llegó a cero: el QF cierra la farmacia para dedicarse a su familia y buscar otro trabajo. Final de la partida.`:`Día ${game.day}: el ánimo del QF llegó a cero y decide cerrar la farmacia. Final de la partida.`);save()}
}
function checkBankruptcy(){
 if(!game||game.tutorial||game.gameOver)return;
 if(game.debt>=BANKRUPT_DEBT){game.pendingBankrupt=true;return}
 if(game.debt>=BANKRUPT_DEBT*0.6)addNotice('quiebra-aviso-'+Math.floor(game.debt/BANKRUPT_DEBT*10),'AVISO DEL BANCO: DEUDA ALTA',`Tu deuda es de ${pesos(game.debt)}. Si llega a ${pesos(BANKRUPT_DEBT)}, el banco embarga la farmacia y el juego termina. Abona con tu efectivo en la casa y evita gastos que no necesites.`,'alerta');
}
function endingStats(){return `<p class="mini">Jornadas completadas: ${Math.max(0,game.day-1)} · Efectivo: ${pesos(game.cash)} · Deuda: ${pesos(game.debt)}</p>`}
function stockClosureHtml(){return `<section class="content ending-credits"><figure class="ending-pic"><img src="${assetUrl('assets/endings/clausura-seremi.webp')}" alt="La puerta de la farmacia con un cartel de clausurado"></figure><div class="paper center"><h2>LA SEREMI CLAUSURA LA FARMACIA</h2><p>En apenas ${STOCK_STRIKE_WINDOW} jornadas, ${STOCK_STRIKES_MAX} pacientes con la receta en regla se fueron sin su medicamento porque en la bodega no había existencias.</p><p>Un fiscalizador de SEREMI cuelga el sello de clausura en la puerta: «Una farmacia sin stock no es solo un mal negocio. Hay gente que depende de lo que usted debía tener en el estante».</p><p>Pedir a tiempo también era parte de tu trabajo.</p><p><b>FIN</b></p>${endingStats()}<p class="mini">Situación ficticia con fines narrativos; no representa un resultado administrativo automático en Chile.</p></div></section>${actionbar([['NUEVA PARTIDA','new','green'],['MENÚ PRINCIPAL','menu','dark']])}`}
function bankruptcyHtml(){return `<section class="content ending-credits"><figure class="ending-pic"><img src="${assetUrl('assets/endings/embargo.webp')}" alt="Un funcionario anota el embargo sobre el mostrador de la farmacia"></figure><div class="paper center"><h2>EL BANCO EMBARGA LA FARMACIA</h2><p>La deuda llegó a ${pesos(game.debt)}. El ejecutivo de Banco Cajita Vecina deja un aviso en la puerta, doña Gladys recoge sus llaves y los estantes quedan vacíos.</p><p>En casa, Charlitos dibuja la farmacia con una cortina cerrada. Su abuela lo cuida mientras tú buscas trabajo de dependiente.</p><p>Cada peso gastado sin mirar las cuentas pesaba más que los medicamentos.</p><p><b>FIN</b></p>${endingStats()}<p class="mini">Situación ficticia con fines narrativos.</p></div></section>${actionbar([['NUEVA PARTIDA','new','green'],['MENÚ PRINCIPAL','menu','dark']])}`}
// ---------- Trucos (secreto) ----------
const CHEAT_CLICKS=30;
const CHEATS={
 MAESTRODEBOLSILLO:{info:'Cifunando aparece al día siguiente.',run(){game.force=game.force||{};game.force.cifunando=true}},
 FARKASGOD:{info:'+$500.000 en efectivo.',run(){game.cash+=500000}},
 CARLOSNEIRA:{info:'Carlos Neira aparece al día siguiente.',run(){game.force=game.force||{};game.force.carlos=true}},
 ROBODELSIGLO:{info:'Nunca más te roban.',run(){game.noRobbery=true;game.robberyPlan=null}},
 SKIP:{info:'Se atienden bien todos los pacientes, se recibe el pedido, se transcriben los libros, se pasa la fiscalización y se cierra la jornada.',run(){skipDayCorrectly()}},
 SINDEUDA:{info:'La deuda queda en $0.',run(){game.debt=0}},
 TALLERMECANICO:{info:'Todo lo descompuesto queda reparado.',run(){for(const k of Object.keys(game.repairs||{}))game.repairs[k]=false}},
 VIVALAGRIPE:{info:'Brote de gripe al día siguiente.',run(){game.force=game.force||{};game.force.event='gripe'}},
 JORGE:{info:'Jorge Cienfuegos Silva llega en la próxima jornada con receta válida.',run(){game.force=game.force||{};game.force.jorge='ok'}},
 JORGEFALSO:{info:'Jorge Cienfuegos Silva llega en la próxima jornada con receta FALSA (y clausura si se la despachas).',run(){game.force=game.force||{};game.force.jorge='fake'}},
 GORDONYA:{info:'Gordon llega en la próxima jornada (visita siguiente).',run(){game.force=game.force||{};game.force.gordon=true;game.stock.fentermina1875=Math.max(1,game.stock.fentermina1875||0);game.stock.fentermina375=Math.max(1,game.stock.fentermina375||0)}},
 VENIAIVUELVE:{info:'Veniai Rugoso vuelve al día siguiente.',run(){game.force=game.force||{};game.force.veniai=true;game.stock.ozempic2=Math.max(1,game.stock.ozempic2||0)}},
 CHARLITOSFELIZ:{info:'Ánimo de Charlitos al máximo.',run(){game.moodCarlitos=100}},
 SINMULTAS:{info:'Las faltas vuelven a 0.',run(){game.infractions=0}},
 CAJAFUERTEGRATIS:{info:'Caja fuerte instalada gratis.',run(){game.hasSafe=true}},
 KERITO:{info:'Se desbloquean todas las estampas del álbum.',run(){const m=meta();for(const a of ALBUM)if(!m.album[a.id])m.album[a.id]={n:0,day:game.day,at:Date.now(),last:game.day,cheat:true};metaSave()}}
};
function skipDayCorrectly(){
 if(!game||game.scene!=='counter')return;
 const cands=[['dispense',null,null],...Object.keys(RETURN_REASONS).map(r=>['return',null,r]),['police','police-id',null],['police','police-bribe',null],['police','police-illegal-practice',null],['seremi','seremi-rx',null],['retain','retain-unreported',null],['keep-paper',null,null]];
 for(let guard=0;guard<80&&game.scene==='counter'&&game.patientIndex<game.patients.length;guard++){
  const p=game.patients[game.patientIndex],before=game.patientIndex;
  if(p&&!p.done&&p.kind!=='donVictor'&&p.kind!=='carabineros'&&!String(p.kind).startsWith('neighbor')){
   game.idRequested=true;game.qrChecked=true;game.patientVerified=true;p.gaveId=true;
   let done=false;
   for(const [d,rc,rr] of cands){
    const snap=JSON.stringify(game);
    try{finalizePatient(d,rc,rr)}catch(e){}
    if(game.patientResult&&game.patientResult.correct){done=true;break}
    game=JSON.parse(snap);
   }
   if(!done&&!game.patientResult){game.patients[game.patientIndex].done=true}
  }else if(p){p.done=true}
  game.pendingGift=null;ui.modal=null;
  nextPatient();ui.modal=null;
  if(game.patientIndex===before&&game.scene==='counter')game.patientIndex++;
 }
 game.pendingGift=null;ui.modal=null;
 try{postMovements(game.day,'dispatch')}catch(e){}
 // Pedido: se ingresa si llegó bien; si trae diferencia, se informa tal cual.
 for(let g=0;g<12&&game.scene==='receive'&&!game.deliveryDone;g++){
  const d=game.delivery;if(!d)break;
  game.boxOpened=true;const k=d.kind;
  if(['missing','wrong','damaged','surplus'].includes(k)&&typeof reportDelivery==='function')reportDelivery(d.actual,k);
  else acceptDelivery();
  ui.modal=null;game.boxOpened=false;
 }
 if(game.scene==='receive'&&!game.delivery){game.deliveryDone=true;game.scene='close'}
 try{postMovements(game.day,'receipt');postMovements(game.day,'dispatch')}catch(e){}
 // Fiscalización: se acepta o rectifica según lo que corresponda.
 if(game.scene==='inspector'&&!game.inspectionDone){try{game.inspectionIssue=getInspectionIssue()}catch(e){}}
 if(game.scene==='inspector'){inspectDecision(game.inspectionIssue?.proof?'rectify':'acknowledge');ui.modal=null}
 if(game.scene==='inspector'){game.inspectionDone=true;game.scene='close'}
 if(game.scene==='close'){ui.modal=null;closeDayGoHome()}
}
function applyCheat(raw){
 const code=String(raw||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(!game||game.tutorial){return 'Los trucos no funcionan en el turno de práctica.'}
 let c=CHEATS[code];
 const jump=/^SALTODIA(\d{1,2})$/.exec(code);
 if(jump){const n=Number(jump[1]);if(n<=game.day||n>60)return 'SALTODIA necesita un día mayor al actual (máx. 60), por ejemplo SALTODIA12.';c={info:'Saltas a la jornada '+n+'.',run(){game.day=n-1;ui.modal=null;beginNextDay()}}}
 if(!c)return code?'Código no válido.':'Escribe un código.';
 c.run();game.cheated=true;game.cheatsUsed=[...new Set([...(game.cheatsUsed||[]),code])];save();
 return '✔ '+code+': '+c.info+' Los logros quedan bloqueados en esta partida.';
}
function cheatsHtml(){
 const used=(game.cheatsUsed||[]).map(c=>`<li>${escapeText(c)}</li>`).join('');
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Trucos"><div class="modal ins-modal"><div class="section-head"><h2>TRUCOS</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><p class="small">Escribe un código. <b>Si usas trucos, los logros se bloquean en esta partida.</b></p><input id="cheat-code" class="safe-input" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="30" placeholder="CÓDIGO" value="${escapeText(ui.cheatInput||'')}">${ui.cheatMsg?`<p class="small">${escapeText(ui.cheatMsg)}</p>`:''}<div class="btn-row">${btn('APLICAR','cheat-submit','green')}</div>${used?`<p class="tiny muted">Usados en esta partida:</p><ul class="tiny">${used}</ul>`:''}</div></div>`;
}
function safeAmountFromInput(){
 const raw=(typeof document!=='undefined'&&document.getElementById('safe-amount')?.value)??ui.safeAmount??'';
 const n=parseInt(String(raw).replace(/[^0-9]/g,''),10);return Number.isFinite(n)?n:0;
}
function safeMove(dir,amount){
 if(!game.hasSafe)return;
 let a=amount==='all'?'all':Number(amount);
 if(a!=='all'&&!(a>0)){toast('Escribe un monto válido en pesos.');return}
 const room=SAFE_CAP-(game.safe||0);
 if(dir==='dep'){
  if(a==='all')a=Math.min(game.cash,room);
  if(a<=0){toast(game.cash<=0?'No tienes efectivo para guardar.':'La caja fuerte está llena.');return}
  if(a>game.cash){toast(`Solo tienes ${pesos(game.cash)} en efectivo.`);return}
  if(a>room){toast(`Solo caben ${pesos(room)} más en la caja fuerte.`);return}
  ui.safeAnim='dep';game.cash-=a;game.safe=(game.safe||0)+a;toast(`Guardaste ${pesos(a)}`);
 }else if(dir==='wd'){
  if(a==='all')a=game.safe||0;
  if(a<=0){toast('La caja fuerte está vacía.');return}
  if(a>(game.safe||0)){toast(`En la caja fuerte solo hay ${pesos(game.safe||0)}.`);return}
  ui.safeAnim='wd';game.safe-=a;game.cash+=a;toast(`Retiraste ${pesos(a)}`);
 }else return;
 ui.safeAmount='';save();render();
}
function safeHtml(){
 const head=`<div class="section-head"><h2>▣ CAJA FUERTE</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div>`;
 const sprite=(cls='',extra='')=>`<div class="safe-side"><img class="safe-sprite ${cls}" src="${assetUrl('assets/intros/safe_sprite.webp')}" alt="Caja fuerte">${extra}</div>`;
 const anim=ui.safeAnim||'';ui.safeAnim='';
 if(!game.hasSafe)return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Caja fuerte"><div class="modal ins-modal safe-modal">${head}<div class="safe-layout">${sprite('safe-off')}<div class="safe-main"><p class="small">Lo que guardas en la caja fuerte de la casa no te lo pueden robar. Tiene capacidad para ${pesos(SAFE_CAP)}. Para pagar gastos hay que retirar el dinero antes.</p><div class="paper ins-card"><h3>CAJA FUERTE</h3><div class="money-line"><span>Precio único</span><strong>${pesos(SAFE_PRICE)}</strong></div>${btn('COMPRAR','safe-buy','green',game.cash<SAFE_PRICE?'disabled':'')}</div><p class="small">Dinero disponible: <b>${pesos(game.cash)}</b></p><div class="btn-row">${btn('VOLVER','close-modal','cream')}</div></div></div></div></div>`;
 const pct=Math.min(100,Math.round((game.safe||0)/SAFE_CAP*100));
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Caja fuerte"><div class="modal ins-modal safe-modal">${head}<div class="safe-layout">${sprite(anim?'safe-'+anim:'',`<div class="safe-gauge" title="${pct} % lleno"><span style="width:${pct}%"></span></div><p class="tiny muted">${pct} % lleno</p>`)}<div class="safe-main"><div class="money-line"><span>En caja (se puede robar)</span><strong>${pesos(game.cash)}</strong></div><div class="money-line pos"><span>En la caja fuerte (protegido)</span><strong>${pesos(game.safe||0)} / ${pesos(SAFE_CAP)}</strong></div><label class="small safe-label" for="safe-amount">Monto a guardar o retirar (pesos)</label><input id="safe-amount" class="safe-input" type="text" inputmode="numeric" autocomplete="off" placeholder="Ej.: 25000" value="${escapeText(ui.safeAmount||'')}"><div class="btn-row">${btn('GUARDAR','safe-move','green','data-dir="dep"')}${btn('RETIRAR','safe-move','cream','data-dir="wd"')}</div><div class="btn-row">${btn('GUARDAR TODO','safe-move','green','data-dir="dep" data-amount="all"')}${btn('RETIRAR TODO','safe-move','cream','data-dir="wd" data-amount="all"')}</div><p class="small">Los gastos del día se pagan con el efectivo en caja: retira antes de pagar si lo necesitas.</p><div class="btn-row">${btn('VOLVER','close-modal','cream')}</div></div></div></div></div>`;
}
function moneyNoticeHtml(){
 const out=[];
 if((game.day+1)%20===0&&game.scene==='home'){
  const bills=game.billsNext||[],sum=bills.reduce((t,x)=>t+x[1],0);
  out.push(`<div class="notice warn"><h3>MAÑANA ES DÍA DE PAGO</h3><p>Arriendo ${pesos(200000)}${bills.map(b=>` · ${escapeText(b[0].replace('Cuenta de ','').replace(/^./,c=>c.toUpperCase()))} ${pesos(b[1])}`).join('')}.</p><p><b>Total de las cuentas: ${pesos(200000+sum)}</b> (arriendo + cuentas), sin contar los gastos de siempre.${game.hasSafe&&game.safe>0?' Recuerda retirar dinero de la caja fuerte.':''}</p></div>`);
 }
 const rep=pendingRepairs();
 if(rep.length)out.push(`<div class="notice warn"><h3>ARREGLOS PENDIENTES</h3><p>${rep.map(k=>SURPRISES[k].label).join(', ')}. Puedes repararlos en REPARACIONES.</p></div>`);
 if(game.debt>0)out.push(`<div class="notice warn"><h3>DEUDA CON INTERESES</h3><p>La deuda crece 3 % por cada día que sigue pendiente (hoy: ${pesos(game.debt)}).</p></div>`);
 return out.join('');
}

function beginNextDay(){if(game.gameOver)return;game.day++;game.scene='briefing';game.surprise=null;applyRobbery();ongoingLeak();applySurprise();prepareDay();save();render()}
const PROLOGUE_SCENES=[
 ['Tu oficio','Eres químico farmacéutico. Hoy abres tu propia farmacia. Ayer dejaste listo el mostrador. Esta mañana llegaste temprano para contar las cajas una vez más.'],
 ['Charlitos','Tienes un hijo, Charlitos. Vive con el síndrome de Ibanei y, entre sus controles y el colegio, en casa se organizan para acompañarlo cuando lo necesita. Esta mañana te pidió permiso para usar una de las cajas vacías. Tiene un proyecto y dice que todavía es secreto.'],
 ['El turno','Trabajas para sostener tu casa y mantener abierta la farmacia. Cada mes hay que pagar el arriendo, reponer medicamentos y hacer espacio en el horario para los controles de Charlitos. Hoy su abuela lo acompaña. A ti te toca abrir el local.'],
 ['El mostrador','El químico farmacéutico es guardián de la salud de las personas. La persona que te entrega una receta confía en que la vas a leer con cuidado. Si algo te hace dudar, te toca detenerte y revisar, incluso cuando hay fila.']
];
const PRACTICE_TOPICS=[['dispensar','Dispensar'],['devolver','Devolver'],['notificar','Notificar'],['llamar','Llamar al médico'],['libro','Libro de control']];
// Tutoriales exclusivos: se abren desde el aviso de «nueva herramienta» y no forman parte de la práctica principal.
const PRACTICE_EXTRAS=[['sis','Registro SIS'],['mercafarma','Pedidos MercaFarma']];
const PRACTICE_DOCTOR='Dra. Francisca Lagos';
const PRACTICE_STEPS=[
 {key:'dispense',topic:'dispensar',title:'Una caja para el paciente',kind:'controlled',
  instruction:'La receta pide 1 caja y hay 11 en la farmacia. Compara el nombre y el RUT de la receta con los del carnet y pulsa Dispensar.',
  result:'Entregaste 1 caja. El stock bajó de 11 a 10. Las cajas disponibles son las existencias de la farmacia.',
  fields:()=>({drug:'clonazepam05',rxType:'RETENIDA'}),
  hints:[{sel:'.rx-tpl',text:'Compara aquí el nombre y el RUT de la receta…'},{sel:'.panel-right .dark-card',text:'…con los del carnet. Si coinciden, sigue.'},{sel:'.stock-big',text:'Hay 11 cajas disponibles. La receta pide 1.'},{sel:'[data-action="dispense"]',text:'Todo en orden: pulsa Dispensar.'}]},
 {key:'missingid',topic:'devolver',title:'Paciente sin cédula o DNI',kind:'missingid',
  instruction:'Si el paciente no trae su cédula o DNI, devuelve la receta y selecciona «El paciente no porta cédula o DNI».',
  result:'Receta devuelta por falta de DNI. El paciente dice «Ya, voy a buscarlo y vuelvo. Gracias».',
  fields:()=>({drug:'clonazepam05',rxType:'RETENIDA',noDocument:true,gaveId:false,quote:'Pucha, parece que dejé el carnet en la casa. ¿Me lo puede entregar igual?'}),
  hints:[{sel:'.panel-right .dark-card',text:'Aquí debería aparecer el carnet. Sin identificación no se puede atender.'},{sel:'[data-action="return"]',text:'Pulsa Devolver y elige «El paciente no porta cédula o DNI».'}]},
 {key:'fakeid',topic:'notificar',title:'Un carnet sospechoso',kind:'fakeid',
  instruction:'Pulsa Verificar y luego Verificar identidad. Usa el lector de huella. Si no coincide, pulsa Notificar y elige «Avisar a Policía · Carnet presuntamente falsificado».',
  result:'Notificaste a Policía por carnet presuntamente falsificado después de comprobar la huella.',
  fields:()=>({drug:'clonazepam05',rxType:'RETENIDA'}),
  hints:[{sel:'.panel-right .dark-card',text:'Este carnet se ve normal, pero conviene comprobarlo.'},{sel:'[data-action="inspect"]',text:'Pulsa Verificar para revisar la identidad con el lector de huella.'},{sel:'[data-action="notify"]',text:'La huella NO coincide: el carnet es falso. Pulsa Notificar y elige «Avisar a Policía · Carnet presuntamente falsificado».'}]},
 {key:'sisok',topic:'sis',solo:true,title:'Un médico inscrito',kind:'correct',
  instruction:'Antes de dispensar puedes comprobar al médico. Pulsa Verificar → ABRIR REGISTRO SIS → CONSULTAR REGISTRO. Si el prescriptor aparece inscrito y la firma coincide, la receta está bien: vuelve al mesón y dispensa.',
  result:'El SIS confirmó al prescriptor y la receta se despachó. Si el médico figura y la firma calza, no hay nada que denunciar.',
  fields:()=>({drug:'losartan',rxType:'SIMPLE'}),
  hints:[{sel:'.rx-tpl',text:'Mira quién firma esta receta y cómo es su firma.'},{sel:'[data-action="inspect"]',text:'Pulsa Verificar para abrir las herramientas de revisión.'},{sel:'[data-action="sis"]',text:'Abre el REGISTRO SIS y pulsa CONSULTAR REGISTRO.'},{sel:'[data-action="back-counter"]',text:'El médico figura en el SIS y la firma coincide. Vuelve al mesón.'},{sel:'[data-action="dispense"]',text:'Todo en orden: Dispensar.'}]},
 {key:'sis',topic:'sis',solo:true,title:'Un médico que no existe',kind:'fakeDoctor',
  instruction:'Esta receta parece normal, pero hay que comprobar al médico. Pulsa Verificar → ABRIR REGISTRO SIS → CONSULTAR REGISTRO. Si el prescriptor no figura, la receta es falsa: pulsa Notificar y elige «Avisar a SEREMI · Receta presuntamente falsificada».',
  result:'Consultaste el SIS, el prescriptor no existía y avisaste a SEREMI. La receta se retiene.',
  fields:()=>({drug:'clonazepam05',rxType:'RETENIDA',prescriber:'Dr. Mario Ibáñez',prescriberRegistered:false,prescriberRut:'39.900.004-1',signature:'M. Ibáñez'}),
  hints:[{sel:'.rx-tpl',text:'Mira quién firma esta receta. ¿Será un médico inscrito?'},{sel:'[data-action="inspect"]',text:'Pulsa Verificar para abrir las herramientas de revisión.'},{sel:'[data-action="sis"]',text:'Abre el REGISTRO SIS y pulsa CONSULTAR REGISTRO para ver si el médico existe.'},{sel:'[data-action="notify"]',text:'El prescriptor NO figura en el SIS: la receta es falsa. Pulsa Notificar y elige «Avisar a SEREMI».'}]},
 {key:'call',topic:'llamar',title:'Confirmar con el médico',kind:'correct',
  instruction:'Si dudas de una receta, puedes llamar al médico. Pulsa Verificar → ☎ LLAMAR AL MÉDICO. Solo hay un intento por atención. En el juego real casi siempre nadie contesta (3 de cada 4 llamadas); aquí contestará para que veas cómo se ve. Después dispensa.',
  result:'Llamaste al médico y confirmó la receta. Recuerda: en el juego real solo contesta 1 de cada 4 veces, y que nadie conteste no prueba nada.',
  fields:()=>({drug:'losartan',rxType:'SIMPLE'}),
  hints:[{sel:'.rx-tpl',text:'Esta receta se ve en orden, pero practiquemos la llamada.'},{sel:'[data-action="inspect"]',text:'Pulsa Verificar para llegar al botón de llamada.'},{sel:'[data-action="call-doctor"]',text:'Pulsa LLAMAR AL MÉDICO. Tienes un solo intento por paciente.'},{sel:'[data-action="back-counter"]',text:'El médico reconoció la receta. Vuelve al mesón para dispensar.'},{sel:'[data-action="dispense"]',text:'Todo confirmado: ahora sí, Dispensar.'}]},
 {key:'expired',topic:'devolver',title:'Una receta vencida',kind:'controlled',
  instruction:'Mira la fecha de la receta. Una receta retenida vale 1 mes. Si ya venció, devuélvela con el motivo «Receta vencida».',
  result:'Receta devuelta por estar vencida. El paciente se la llevó para pedir una nueva.',
  fields:()=>({drug:'clonazepam05',rxType:'RETENIDA',rxDate:rxExpiredDate(1,12),quote:'La receta era del mes pasado, ¿igual sirve?'}),
  hints:[{sel:'.rx-tpl',text:'Mira la fecha de emisión. Una retenida vale solo 1 mes.'},{sel:'[data-action="return"]',text:'Vencida: Devolver y elegir «Receta vencida».'}]},
 {key:'simple',topic:'dispensar',title:'Receta simple',kind:'correct',
  instruction:'Esta receta es simple: no se retiene ni se anota en el Libro. Si todo coincide, pulsa Dispensar.',
  result:'Entregaste la caja. Una receta simple no se queda en la farmacia ni va al Libro de control.',
  fields:()=>({drug:'losartan',rxType:'SIMPLE'}),
  hints:[{sel:'.rx-tpl',text:'Receta simple: el paciente puede quedarse con el papel.'},{sel:'[data-action="dispense"]',text:'Nombre, RUT y fecha en orden: Dispensar.'}]},
 {key:'electronic',topic:'dispensar',title:'Receta electrónica',kind:'correct',
  instruction:'La receta electrónica trae un código. Pulsa «VALIDAR CÓDIGO» antes de dispensar.',
  result:'Código validado y medicamento entregado. Una electrónica no se archiva en papel.',
  fields:()=>({drug:'losartan',rxType:'ELECTRÓNICA'}),
  hints:[{sel:'.e-card',text:'Esta receta es electrónica: trae un código de barras.'},{sel:'[data-action="verify-qr"]',text:'Pulsa VALIDAR CÓDIGO para comprobar que es auténtica.'},{sel:'[data-action="dispense"]',text:'Código válido: ahora sí, Dispensar.'}]},
 {key:'retained',topic:'libro',title:'La receta se queda en la farmacia',kind:'controlled',
  instruction:'Consulta en Protocolos la condición de venta. Este medicamento requiere receta retenida. Está en orden: dispénsala y después registra los despachos en el Libro de control del cierre.',
  result:'Dispensación registrada. La receta física queda archivada en la farmacia. Ahora completa el cierre y el Libro de control.',
  fields:()=>({drug:'clonazepam2',rxType:'RETENIDA'}),
  hints:[{sel:'.manual',text:'En Protocolos ves qué medicamentos son retenidos.'},{sel:'[data-action="dispense"]',text:'Está en orden: Dispensar. La receta queda archivada.'}]}
];
const PRACTICE_CLOSING_HINTS=[{sel:'[data-action="post-dispatch"]',text:'Pulsa aquí: el Libro de control registra las cajas entregadas.'}];
const PRACTICE_TOUR=[
 {sel:'.rx-tpl',text:'Esta es la RECETA. Revisa nombre, RUT, fecha y quién la firmó.'},
 {sel:'.panel-right .dark-card',text:'Este es el CARNET del paciente. Su nombre y RUT deben coincidir con la receta.'},
 {sel:'.stock-big',text:'Este es el STOCK: cuántas cajas tienes. Si no alcanza, no puedes dispensar.'},
 {sel:'.actionbar',text:'Estos son tus BOTONES: Dispensar, Devolver, Verificar y Notificar.'}
];
const PRACTICE_OUTRO=[
 {title:'Dinero y multas',text:'Cada atención mueve la caja de la farmacia. Un error grave puede traer una falta o una multa, y cada 20 jornadas hay que pagar el arriendo y las cuentas. La casa te avisa la tarde anterior.',img:'assets/gifts/moneda-100.png'},
 {title:'Robos e imprevistos',text:'Más adelante irán apareciendo la reposición con costo, la caja fuerte, robos de dinero y fallas en la farmacia (teléfono, computador, refrigerador, gotera, cortina). Se cuidan con el seguro, la alarma y la caja fuerte, y se arreglan en la casa. Las novedades se van sumando con los días y te las explicamos cuando aparecen; todo está en el Manual, pestaña ECONOMÍA.',img:'assets/robbery/'+'robo.webp'},
 {title:'Charlitos y el ánimo',text:'Tu ánimo y el de Charlitos suben o bajan según cómo te va. Cuida a tu familia además de la farmacia.',img:'assets/carlitos/jugador.webp'},
 {title:'Álbum y logros',text:'Cada paciente nuevo que atiendes se anota en el álbum, y los logros premian tu constancia. Los encuentras en el menú.',img:'assets/patients/tuguel_lacras.webp',sil:true}
];
function practiceSteps(){return (game.tutorial?.steps||[0,1,2,5,6,7,8,9].filter(i=>PRACTICE_STEPS[i]&&!PRACTICE_STEPS[i].solo)).map(i=>PRACTICE_STEPS[i])}
function practiceStep(){return game?.tutorial?practiceSteps()[game.patientIndex]||null:null}
function practiceKey(){const t=game?.tutorial;if(!t)return '';return t.closing?'close':(practiceStep()?.key||'')+(practiceStep()?.key==='electronic'&&game.patients[game.patientIndex]?.qrValidation==='valid'?'-ok':'')}
function practiceCompareText(p){
 const a=String(p.rxRut||''),b=String(p.rut||'');
 if(a&&b&&a!==b){return a.slice(0,-1)===b.slice(0,-1)?`Mira el RUT: termina en ${a.slice(-1)} en la receta y en ${b.slice(-1)} en el carnet.`:`El RUT de la receta (${a}) no es el del carnet (${b}).`}
 return `El nombre y el RUT (${b}) coinciden entre la receta y el carnet.`;
}
function onboardingPanel(title,body,buttons,layout=''){
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="${escapeText(title)}"><div class="modal onboarding-modal ${layout}"><h2>${escapeText(title)}</h2>${body}<div class="btn-row">${buttons}</div></div></div>`;
}
function onboardingModal(){
 if(game.scene==='welcome')return onboardingPanel('ANTES DE ABRIR', '<p>Conoce la historia de tu familia y elige cómo comenzar.</p><p>El día 0 te enseña a revisar documentos, devolver recetas, notificar y registrar el cierre. Puedes repetirlo desde el Manual.</p>',btn('HACER TURNO DE PRÁCTICA · DÍA 0','choose-practice','green')+btn('IR AL DÍA 1','choose-campaign','cream'));
 if(game.scene==='prologue'){
  const index=game.onboarding.step;
  const [title,text]=PROLOGUE_SCENES[index];
  const label=index===3?(game.onboarding.route==='practice'?'EMPEZAR PRÁCTICA':'ABRIR LA FARMACIA'):'SIGUIENTE';
  return onboardingPanel(title,`<div class="prologue-art prologue-art-${index}" role="img" aria-label="${escapeText(title)}"></div><p class="prologue-text">${escapeText(text)}</p>`,(index?btn('ANTERIOR','prologue-back','dark'):'')+btn(label,'prologue-next','green'),'prologue-modal');
 }
 const t=game.tutorial;
 if(ui.modal==='practice-outro'){
  const i=Math.min(Math.max(t.outro,0),PRACTICE_OUTRO.length-1),o=PRACTICE_OUTRO[i];
  return onboardingPanel('LO QUE VIENE · '+(i+1)+'/'+PRACTICE_OUTRO.length,`<div class="outro-art"><img class="${o.sil?'outro-sil':''}" src="${assetUrl(o.img)}" alt="" width="160" height="160"></div><h3 class="outro-title">${escapeText(o.title)}</h3><p>${escapeText(o.text)}</p>`,(i?btn('ANTERIOR','practice-outro-back','dark'):'')+btn(i<PRACTICE_OUTRO.length-1?'SIGUIENTE':'VER RESUMEN','practice-outro-next','green'),'outro-modal');
 }
 if(ui.modal==='practice-complete'){
  const st=practiceTopicState();
  const learned=st.map(x=>`<li class="${x.ok?'ok':'no'}"><span class="prac-mark">${x.ok?'✓':'○'}</span><span class="prac-name">${escapeText(x.label)}${x.ok?'':' <small>(pendiente)</small>'}</span>${btn('REPETIR','practice-repeat','cream',`data-topic="${x.id}"`)}</li>`).join('');
  return onboardingPanel('TURNO DE PRÁCTICA COMPLETADO',`<p>Esto es lo que practicaste:</p><ul class="prac-check">${learned}</ul>${t.gotAch?'<p class="prac-ach">★ Logro: Aprendiz de farmacia</p>':''}<p class="tiny">Puedes repetir un tema cuando quieras, también desde el Manual.</p>`,btn(t.returnState?'VOLVER A MI PARTIDA':'EMPEZAR DÍA 1','practice-finish','green'));
 }
 const step=t.closing?null:practiceStep();
 const [title,instruction]=step?[step.title,step.instruction]:['Cierre y Libro de control','Pulsa «Registrar despachos en libro». El Libro de control registra las cajas entregadas. Después pulsa «Terminar práctica».'];
 return onboardingPanel(t.feedback?'VUELVE A INTENTARLO':title,`<p>${escapeText(t.feedback||instruction)}</p><p class="tiny">Turno de práctica. Puedes volver a intentarlo.</p>`,btn('ENTENDIDO','practice-dismiss','green'));
}
function chooseOpening(route){
 if(game.scene!=='welcome')return;
 game.onboarding={route,step:0};game.scene='prologue';ui.modal='prologue';save();render();
}
function nextPrologue(){
 if(game.scene!=='prologue')return;
 if(game.onboarding.step<3){game.onboarding.step++;save();render();return;}
 if(game.onboarding.route==='practice')startPractice();else startCampaign();
}
function startCampaign(){
 game=newState();game.onboardingComplete=true;prepareDay();ui.modal=null;save();render();
}
function startPractice(returnState=null,topics=null){
 game=newState();game.day=0;game.scene='counter';
 const idxs=PRACTICE_STEPS.map((x,i)=>i).filter(i=>topics?topics.includes(PRACTICE_STEPS[i].topic):!PRACTICE_STEPS[i].solo);
 game.tutorial={returnState,helpOpen:true,feedback:null,closing:false,completed:false,steps:idxs,topics,results:{},outro:-1,tour:-1,hint:0,tourPending:!topics,booked:false,gotAch:false};
 const doc=doctorInfo(PRACTICE_DOCTOR);
 game.patients=idxs.map((si,index)=>{
  const spec=PRACTICE_STEPS[si];
  const p=makePatient(spec.kind,index);
  Object.assign(p,{noDocument:false,gaveId:true,idUndercover:false,qty:1,rxDate:dateOf(0),prescriber:PRACTICE_DOCTOR,prescriberRut:doc.rut,signature:doc.signature,prescriberRegistered:true,birthDate:'18/04/1987',registeredBirthDate:'18/04/1987'},spec.fields());
  if(p.rxType==='ELECTRÓNICA'){p.qrValidation=null;p.folio=String(4100+index*7).padStart(6,'0')}
  initializeIdentityDocument(p,0);initializeForeignPrescriptionId(p);
  return p;
 });
 game.stock.clonazepam05=11;game.bookStock.clonazepam05=11;
 ui.modal='practice-help';ui.notifyOutcome=null;save();render();
}
function practiceRetry(message){
 game.tutorial.feedback=message;game.tutorial.helpOpen=true;ui.modal='practice-help';save();render();return false;
}
function practiceDecisionAllowed(decision,category,reason){
 if(!game.tutorial)return true;
 if(game.tutorial.closing)return false;
 const step=practiceStep();if(!step)return false;
 const p=game.patients[game.patientIndex];
 const stock=game.stock[p.drug];
 switch(step.key){
  case 'missingid':
   if(decision!=='return')return practiceRetry('El paciente no trae cédula ni DNI, así que no podemos comprobar quién es. Devuelve la receta.');
   if(reason!=='id-missing')return practiceRetry('Devolviste la receta, pero con otro motivo. Aquí falta la cédula: selecciona «El paciente no porta cédula o DNI».');
   return true;
  case 'expired':{
   const e=rxExpiryDate(p);
   if(decision!=='return')return practiceRetry(`Mira la fecha: la receta se emitió el ${p.rxDate} y una retenida vale ${rxValidityLabel(p)}. Venció el ${e?printableDate(e):'—'}. Devuélvela.`);
   if(reason!=='rx-expired')return practiceRetry('Devolviste la receta, pero con otro motivo. El problema es la fecha: selecciona «Receta vencida».');
   return true;}
  case 'fakeid':
   if(p.identityScan!=='mismatch')return practiceRetry('Primero comprueba la huella: Verificar → Verificar identidad → Colocar dedo.');
   if(decision!=='police'||category!=='police-id')return practiceRetry('La huella del paciente no coincide con el carnet. Abre Notificar y elige «Avisar a Policía · Carnet presuntamente falsificado».');
   return true;
  case 'sisok':
   if(!game.sisChecks[p.folio])return practiceRetry('Primero comprueba al médico: Verificar → ABRIR REGISTRO SIS → CONSULTAR REGISTRO.');
   if(decision!=='dispense')return practiceRetry('El prescriptor figura en el SIS y la firma coincide: la receta está en orden. Pulsa Dispensar.');
   return true;
  case 'sis':
   if(!game.sisChecks[p.folio])return practiceRetry('Primero comprueba al médico: Verificar → ABRIR REGISTRO SIS → CONSULTAR REGISTRO.');
   if(decision!=='seremi'||category!=='seremi-rx')return practiceRetry('El prescriptor no figura en el SIS: la receta es falsa. Abre Notificar y elige «Avisar a SEREMI · Receta presuntamente falsificada».');
   return true;
  case 'call':
   if(!p.callStatus)return practiceRetry('Primero llama al médico: Verificar → ☎ LLAMAR AL MÉDICO.');
   if(decision!=='dispense')return practiceRetry('El médico reconoció la receta y todo coincide. Pulsa Dispensar.');
   return true;
  case 'electronic':
   if(decision==='dispense'&&p.qrValidation!=='valid')return practiceRetry('Una receta electrónica se valida antes de entregar. Pulsa «VALIDAR CÓDIGO» y luego Dispensar.');
   if(decision!=='dispense')return practiceRetry(`${practiceCompareText(p)} El código es auténtico: valídalo y pulsa Dispensar.`);
   return true;
  default:
   if(decision!=='dispense')return practiceRetry(`${practiceCompareText(p)} La receta está vigente y hay ${stock} cajas disponibles. Pulsa Dispensar.${step.key==='retained'?' La receta física se archiva al entregar el medicamento.':''}`);
   return true;
 }
}
function advancePractice(){
 if(!game.patientResult||!game.patients[game.patientIndex]?.done)return;
 const t=game.tutorial,step=practiceStep();
 if(step)t.results[step.key]=game.patientResult==='skip'?'skip':'ok';
 game.patientIndex++;game.patientResult=null;game.idRequested=false;game.patientVerified=false;game.qrChecked=false;ui.notifyOutcome=null;
 t.hint=0;t.tour=-1;
 if(game.patientIndex>=t.steps.length){
  if(game.dispatches.some(x=>!x.posted)){game.scene='close';game.deliveryDone=true;t.closing=true;}
  else{game.scene='counter';t.helpOpen=false;completePractice();return;}
 }else game.scene='counter';
 t.helpOpen=true;t.feedback=null;ui.modal='practice-help';save();render();
}
function practiceTopicState(){

 const t=game.tutorial,steps=practiceSteps(),m=meta();
 const extraRun=Boolean(t.topics&&t.topics.length&&t.topics.every(x=>PRACTICE_EXTRAS.some(e=>e[0]===x)));
 return (extraRun?PRACTICE_EXTRAS.filter(e=>t.topics.includes(e[0])):PRACTICE_TOPICS).map(([id,label])=>{
  const ss=steps.filter(x=>x.topic===id);
  const mine=ss.length>0&&ss.every(x=>t.results[x.key]==='ok')&&(id!=='libro'||t.booked);
  return {id,label,ok:mine||Boolean(m.tutorial&&m.tutorial[id])};
 });
}
function persistPractice(){
 const t=game?.tutorial;if(!t)return;
 const m=meta();m.tutorial=m.tutorial||{};
 for(const x of practiceTopicState())if(x.ok)m.tutorial[x.id]=true;
 metaSave();
 if(PRACTICE_TOPICS.every(([id])=>m.tutorial[id])&&achGrant('aprendiz'))t.gotAch=true;
}
function finishPractice(){
 if(!game.tutorial)return;
 persistPractice();
 const restored=game.tutorial.returnState;
 if(restored){game=restored;ui.modal=null;save();render();}else startCampaign();
}
function completePractice(){
 if(game.dispatches.some(x=>!x.posted))return practiceRetry('Falta registrar los despachos. Pulsa «Registrar despachos en libro» antes de terminar.');
 const t=game.tutorial;t.booked=true;t.closing=false;t.helpOpen=false;persistPractice();
 if(!t.topics){t.outro=0;ui.modal='practice-outro';}else{t.completed=true;ui.modal='practice-complete';}
 save();render();
}
function practiceCoach(modal){
 if(typeof document==='undefined')return;
 document.querySelectorAll('.coach-bubble').forEach(x=>x.remove());
 document.querySelectorAll('.coach-target').forEach(x=>x.classList.remove('coach-target'));
 const t=game?.tutorial;
 if(!t||modal||t.completed||t.helpOpen)return;
 let list,idx,tour=false;
 if(t.tour>=0){list=PRACTICE_TOUR;idx=t.tour;tour=true}
 else{list=t.closing?PRACTICE_CLOSING_HINTS:(practiceStep()?.hints||[]);idx=t.hint}
 if(idx<0)return;
 while(idx<list.length&&!document.querySelector(list[idx].sel))idx++;
 if(idx>=list.length)return;
 const h=list[idx],el=document.querySelector(h.sel);
 el.classList.add('coach-target');
 let r=el.getBoundingClientRect();
 if((r.bottom<0||r.top>innerHeight)&&el.scrollIntoView){el.scrollIntoView({block:'center'});r=el.getBoundingClientRect()}
 const b=document.createElement('div');b.className='coach-bubble';b.setAttribute('role','status');
 b.innerHTML=`<p>${escapeText(h.text)}</p><div class="coach-row"><span class="coach-n">${idx+1}/${list.length}</span><button class="smallbtn" data-action="coach-skip">${tour?'SALTAR RECORRIDO':'OCULTAR'}</button><button class="smallbtn coach-next" data-action="coach-next">${idx+1<list.length?'SIGUIENTE ›':'ENTENDIDO'}</button></div>`;
 b.dataset.idx=idx;
 app.appendChild(b);
 const sx=window.scrollX,sy=window.scrollY,w=Math.min(300,innerWidth-24);
 b.style.width=w+'px';
 const bh=b.offsetHeight;
 let top=r.top+sy-bh-12;
 if(r.top-bh-12<0){top=r.bottom+sy+12;if(r.bottom+bh+12>innerHeight)top=Math.max(r.top,8)+sy+8}
 b.style.top=Math.max(top,sy+4)+'px';
 b.style.left=Math.min(Math.max(12+sx,r.left+sx),sx+innerWidth-w-12)+'px';
}

function startNew(){game=newState();game.day=0;game.scene='welcome';ui={...ui,modal:'start-choice',manual:'INICIO'};save();render()}
function guardianDuoPortrait(p){
 const son=subjectPortrait({kind:'son',catalogId:p.sonCatalogId,name:p.sonName},'stage');
 return `<span class="duo-person duo-father">${subjectPortrait(p)}</span><span class="duo-person duo-son">${son}</span>`;
}
function stage(which,label,sub='',speech=''){
 let p=which==='pharmacy'&&['counter','inspect'].includes(game?.scene)?game.patients?.[game.patientIndex]:null;
 const key=p?`${p.portraitSeed}-${game.day}-${game.patientIndex}`:'';
 const arriving=game?.scene==='counter'&&key!==ui.arrivalKey;
 if(arriving)ui.arrivalKey=key;
 const person=p?`<div class="stage-character ${p.guardianVisit?'duo ':''}${p.kind==='specialCarlos'?'carlos':p.kind==='chinese'?'nomeh':p.kind==='clubNocturno'?'club':p.kind==='tuguelExpired'||p.kind==='tuguelFake'?'tuguel':'regular'} ${arriving?'patient-arriving':''}">${p.guardianVisit?guardianDuoPortrait(p):subjectPortrait(p)}</div>`:'';
 if(which==='home'||which==='book')return `<div class="stage ${which} scenic-only" role="img" aria-label="${which==='home'?'Familia reunida en el hogar':'Estanterías de medicamentos de la farmacia'}"></div>`;
 if(p&&p.done&&p.outcomeQuote&&speech===p.quote)speech=p.outcomeQuote;
 return `<div class="stage ${which}">${person}<div class="stage-label"><b>${escapeText(label)}</b><small>${escapeText(sub)}</small></div>${speech?`<div class="speech">${escapeText(speech)}</div>`:''}</div>`;
}
function sisAvailable(){
 return game.day>=SIS_UNLOCK_DAY||Boolean(game.tutorial);
}
// El registro SIS solo se consulta con un paciente en el mostrador (no en el briefing, la casa ni el cierre).
function sisUsable(){
 return sisAvailable()&&['counter','inspect'].includes(game.scene)&&Boolean(game.patients[game.patientIndex]);
}
function stockStrikePill(){if(game.tutorial||game.mfTutorial)return '';let n=0;try{n=strikeWindow().length}catch(e){}return (n>0||unlocked('mercafarma'))?`<span class="hud-stat${n>0?' hud-warn':''}" title="Pacientes que se fueron sin su medicamento por falta de stock en los últimos ${STOCK_STRIKE_WINDOW} días. Con ${STOCK_STRIKES_MAX}, la SEREMI clausura.">📦 STOCK <strong>${n}/${STOCK_STRIKES_MAX}</strong></span>`:''}
function header(){if(game.tutorial){const t=game.tutorial,n=t.steps?t.steps.length:4,i=Math.min(game.patientIndex,n),label=t.closing?'CIERRE DEL TURNO':`PACIENTE ${Math.min(i+1,n)} DE ${n}`,pct=Math.round((t.closing?n:i)/n*100),cur=game.patients[game.patientIndex];return `<header class="game-top"><div class="brand">DÍA 0 · TURNO DE PRÁCTICA<span class="prac-count">${label}</span><div class="prac-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div></div><div class="btn-row">${btn('VER INSTRUCCIÓN','practice-help','cream')}${!t.closing&&cur&&!cur.done?btn('SALTAR ESTE PASO','practice-skip','cream'):''}${btn('MANUAL','manual','dark')}${btn('SALIR DE LA PRÁCTICA','practice-exit','dark')}</div></header>`}let unread=(game.notifications||[]).filter(x=>!x.seen).length;return `<header class="game-top"><div class="brand brand-logo"><img src="${assetUrl('assets/branding/recipe-please-logo.png')}" alt="Recipe, Please" width="1254" height="1254"></div><div class="topstats"><span class="hud-stat">DÍA <strong>${z(game.day)}</strong> · ${dateOf(game.day)}</span><span class="hud-stat${game.debt>0?' hud-debt':''}" title="${game.debt>0?`Efectivo ${pesos(game.cash)} · Deuda ${pesos(game.debt)}. El saldo negativo es una línea de crédito: crece un 3 % por día.`:'Dinero disponible'}">💵 ${game.debt>0?'SALDO':'EFECTIVO'} <strong>${pesos(game.debt>0?game.cash-game.debt:game.cash)}</strong></span><span class="hud-stat${game.infractions>0?' hud-warn':''}">⚠ FALTAS <strong>${game.infractions}</strong></span>${stockStrikePill()}${moodBar('🧑‍⚕️ QF',game.moodQf,'qf',true)}${moodBar('👦 CHARLITOS',game.moodCarlitos,'carlitos',true)}</div><button class="smallbtn mobile-top-toggle" data-action="toggle-top" aria-expanded="${ui.topOpen?'true':'false'}">${ui.topOpen?'✕ CERRAR':'☰ OPCIONES'}${unread&&!ui.topOpen?`<span class="notification-count">${unread}</span>`:''}</button><div class="top-actions${ui.topOpen?' open':''}"><button class="smallbtn audio-toggle" data-action="audio" aria-haspopup="dialog" title="Audio: activar, desactivar y regular el volumen">${ui.soundEnabled||ui.musicEnabled?'♫ AUDIO':'♪ AUDIO: NO'}</button><button class="smallbtn" data-action="gifts">♢ REGALOS (${(game.gifts||[]).filter(g=>!g.used).length})</button><button class="smallbtn" data-action="album">▦ ÁLBUM (${albumCount()}/${ALBUM.length})${Object.keys(meta().fresh).length?`<span class="notification-count">${Object.keys(meta().fresh).length}</span>`:''}</button><button class="smallbtn" data-action="achievements">★ LOGROS (${achCount()}/${ACHIEVEMENTS.length})</button><button class="smallbtn" data-action="calendar">▦ CALENDARIO</button><button class="smallbtn" data-action="phone">☎ AVISOS ${unread?`<span class="notification-count">${unread}</span>`:''}</button>${sisUsable()?'<button class="smallbtn" data-action="sis">▣ REGISTRO SIS</button>':''}<button class="smallbtn" data-action="manual">? MANUAL</button><button class="smallbtn" data-action="book">▤ LIBRO</button>${game.scene==='book'?'':'<button class="smallbtn" data-action="go-menu">⌂ INICIO</button>'}<button class="smallbtn" data-action="menu">☷ MENÚ</button></div></header>`}
const FOCUSABLE='button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]';
let renderedModal=null;
let modalOpener=null;
let clickedAction=null;

function focusKey(element){
 if(element?.id)return {id:element.id};
 const action=element?.dataset?.action;
 return action?{action,attributes:{...element.dataset}}:null;
}
function restoreFocus(root,key){
 if(!key)return false;
 const element=key.id?root.querySelectorAll('[id]'):root.querySelectorAll('[data-action]');
 const match=[...element].find(node=>!node.disabled&&node.getClientRects().length&&
  (key.id?node.id===key.id:Object.entries(key.attributes).every(([name,value])=>node.dataset[name]===value)));
 if(!match)return false;
 match.focus({preventScroll:true});
 return true;
}
function clearModalRendering(){
 document.documentElement?.classList.remove('modal-open');
 renderedModal=null;
 modalOpener=null;
}
// Efectos visuales breves: destello al acertar, temblor al errar, monedas al cobrar y fundido entre escenas.
const SCENE_FADE={briefing:['🌅','MAÑANA'],inspector:['🔎','TARDE · VISITA'],close:['🌇','ATARDECER'],home:['🌙','NOCHE']};
function playFx(){
 const main=app.querySelector('.shell');if(!main)return;
 const fx=ui.fx;ui.fx=null;
 if(fx==='ok'||fx==='bad'){main.classList.remove('fx-ok','fx-bad');void main.offsetWidth;main.classList.add('fx-'+fx);setTimeout(()=>main.classList.remove('fx-'+fx),700)}
 if(fx==='coin'){const l=document.createElement('div');l.className='coin-burst';l.setAttribute('aria-hidden','true');l.innerHTML=Array.from({length:9},(_,i)=>`<i style="left:${8+i*10}%;animation-delay:${i*70}ms">🪙</i>`).join('');app.appendChild(l);setTimeout(()=>l.remove(),1800)}
 if(ui.hudDeltas?.length){
  const ds=ui.hudDeltas;ui.hudDeltas=[];
  const sum={};ds.forEach(x=>{sum[x.who]=(sum[x.who]||0)+x.d});
  Object.entries(sum).forEach(([who,d])=>{if(!d)return;const tr=app.querySelector(`.game-top .mood-track[data-mood="${who==='carlitos'?'carlitos':'qf'}"]`);if(!tr)return;const b=document.createElement('b');b.className='hud-delta '+(d>0?'up':'down');b.setAttribute('aria-hidden','true');b.textContent=(d>0?'+':'−')+Math.abs(d);tr.appendChild(b);setTimeout(()=>b.remove(),1700)});
 }
 if(game.scene!==ui.lastScene){
  const prev=ui.lastScene;ui.lastScene=game.scene;
  const t=SCENE_FADE[game.scene];
  if(prev&&t&&!game.tutorial&&!game.mfTutorial&&!ui.modal&&!game.gameOver){
   const l=document.createElement('div');l.className='scene-fade';l.setAttribute('aria-hidden','true');l.innerHTML=`<b>${t[0]}</b><span>${t[1]}</span><small>DÍA ${z(game.day)}</small>`;document.body.appendChild(l);setTimeout(()=>l.remove(),1300);
  }
 }
}
function wrap(body){
 const modal=ui.modal?modalHtml():'';
 const previous=app.querySelector('.modal');
 const currentFocus=document.activeElement;
 const sameModal=Boolean(modal&&renderedModal===ui.modal);
 const priorFocus=sameModal?focusKey(currentFocus):null;
 const scrollTop=sameModal?previous?.scrollTop||0:0;
 if(modal&&!renderedModal){
  modalOpener=focusKey(clickedAction||currentFocus);
  toastEl.classList.remove('show');
 }
 const returning=modal?null:modalOpener;
 app.innerHTML=`<main class="shell" data-practice-step="${game.tutorial?practiceKey():''}"${modal?' inert aria-hidden="true"':''}>${['welcome','prologue'].includes(game.scene)||game.gameOverReason==='day-seven-false-prescription'?'':header()}${body}</main><div class="footer">RECIPE, PLEASE · Edición 1.9.222 · Una obra de ficción. Simulación farmacéutica simplificada, no una guía clínica ni normativa. Proyecto de ficción sin fines comerciales; marcas e instituciones nombradas son parodias. Por Ciclobenzaprina.</div>${modal}`;
 bindDrag();
 playFx();
 practiceCoach(modal);
 if(!modal){
  clearModalRendering();
  restoreFocus(app,returning);
  return;
 }
 renderedModal=ui.modal;
 document.documentElement?.classList.add('modal-open');
 const overlay=app.querySelector('.overlay');
 if(!overlay?.matches?.('.overlay'))return;
 const dialog=overlay.querySelector('.modal')||overlay;
 dialog.tabIndex=-1;
 overlay.setAttribute('role','dialog');
 overlay.setAttribute('aria-modal','true');
 const heading=dialog.querySelector('h2,h3');
 if(heading&&!overlay.hasAttribute('aria-label')){
  heading.id='active-dialog-title';
  overlay.setAttribute('aria-labelledby',heading.id);
 }
 dialog.scrollTop=scrollTop;
 if(!restoreFocus(dialog,priorFocus)){
  const target=dialog.matches('.practice-police')?dialog.querySelector('[data-action="notify-police-id"]'):null;
  (target||dialog).focus({preventScroll:true});
 }
}
function trapModalTab(event){
 const dialog=app.querySelector('.overlay .modal');
 if(!dialog?.matches?.('.modal'))return;
 const controls=[...dialog.querySelectorAll(FOCUSABLE)].filter(node=>node.getClientRects().length);
 const position=controls.indexOf(document.activeElement);
 const edge=event.shiftKey?0:controls.length-1;
 if(position<0||position===edge){
  event.preventDefault();
  const next=event.shiftKey?controls[controls.length-1]:controls[0];
  (next||dialog).focus();
 }
}
function btn(text,act,cls='dark',extra=''){return `<button class="btn ${cls}" data-action="${act}" ${extra}>${text}</button>`}
function actionbar(items){return `<div class="actionbar">${items.map(x=>btn(...x)).join('')}</div>`}
// ===== 1.9.222 · Meta-progreso (álbum de pacientes y logros) y resumen de jornada =====
// El progreso del álbum y de los logros vive en una clave aparte: sobrevive a "Nueva partida".
const META_KEY='recipe_please_meta_v1';
let metaCache=null,metaMemory=null;
function meta(){
 if(metaCache)return metaCache;
 let d=null;
 try{let raw=null;try{raw=localStorage.getItem(META_KEY)}catch(e){}d=JSON.parse(raw||metaMemory||'null')}catch(e){d=null}
 if(!d||typeof d!=='object'||Array.isArray(d))d={};
 for(const k of ['album','ach','stats','fresh'])if(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))d[k]={};
 if(!Array.isArray(d.stats.nations))d.stats.nations=[];
 return metaCache=d;
}
function metaSave(){if(TACA_PREVIEW)return;try{const s=JSON.stringify(meta());metaMemory=s;localStorage.setItem(META_KEY,s)}catch(e){}}
let metaToastQueue=[],metaToastBusy=false;
function metaToast(msg){metaToastQueue.push(msg);if(!metaToastBusy)metaToastNext()}
function metaToastNext(){const m=metaToastQueue.shift();if(!m){metaToastBusy=false;return}metaToastBusy=true;toast(m);setTimeout(metaToastNext,2500)}

// ---------- Álbum de pacientes ----------
const RARITY_LABEL={comun:'COMÚN',poco:'POCO COMÚN',rara:'RARA',ultra:'ULTRA RARA'};
const ALBUM=[
 {id:'tuguel',n:1,name:'Tuguel Pagaba',kinds:['tuguelExpired','tuguelFake'],img:'assets/patients/tuguel_lacras.webp',rarity:'comun',
  where:'Jornada 1, siempre. Llega con el carnet vencido. Si lo devuelves, regresa la jornada 2 con un carnet «impecable».',
  odds:'100 % · garantizado',about:'Hablador, simpático y con una receta de clonazepam 2 mg. Dice que todo está «bacán», pero sus documentos cuentan otra historia. Algunos lo llaman «Padre Mouse». Es padre de Patias Pagaba. Antes trabajaba con un parlante que ahora tiene Patias, y Tuguel cree que su hijo lo vendió para comprarse cartas Bolsillomón.'},
 {id:'sicolas',n:2,name:'Sicolás Muros',kinds:['sicolasMuros'],img:'assets/patients/sicolas-muros.webp',rarity:'comun',
  where:'Jornada 2, siempre, apenas se habilita el Registro SIS.',
  odds:'100 % · garantizado',about:'Trae una receta de ketazolam 30 mg firmada por un doctor de la «Clínica Kerito». Nadie en el registro ha oído hablar de él. Lo apodan «Joker Rey». Hubo un tiempo en que quiso cambiarse de sexo.'},
 {id:'don-victor',n:3,name:'Don Invictus',kinds:['donVictor'],img:'assets/patients/don-victor.webp',rarity:'comun',
  where:'Una sola visita por partida, entre las jornadas 2 y 6. No trae receta.',
  odds:'60 % por jornada · ≈ 99 % de pasar en la primera semana',about:'Recorre las calles de la ciudad a altas velocidades, pero sin vehículo. Algunos dicen que su presencia tiene lag, y nadie entiende por qué. Es amigo de todos y no se sabe su origen. Solo se sabe que quiere una moneda: cien pesos. No viene por medicamentos, viene por «una moneita, cien peso».'},
 {id:'rufus',n:4,name:'Rufus',kinds:['rufus'],img:'assets/patients/rufus.webp',rarity:'comun',
  where:'Jornada 5, siempre.',
  odds:'100 % · garantizado',about:'Se presenta con un carnet de fantasía como si fuera auténtico y un único saludo: «ñau».'},
 {id:'nomeh',n:5,name:'No-Meh Wei',kinds:['chinese'],img:'assets/patients/nomeh_busto.webp',rarity:'comun',
  where:'Entre las jornadas 1 y 4: 1 % por jornada y llega seguro la jornada 4.',
  odds:'1 % diario · garantizado el día 4',about:'Anciano de barba blanca que no habla español. En vez de una receta, deja un papel escrito en chino.'},
 {id:'club',n:6,name:'Príncipe Egg',kinds:['clubNocturno'],img:'assets/patients/principe_egg.webp',rarity:'comun',
  where:'Entre las jornadas 1 y 6: 1 % por jornada y llega seguro la jornada 6.',
  odds:'1 % diario · garantizado el día 6',about:'Visitante noruego del club nocturno. No trae receta, sino una tarjeta. Si le pides identificación, saca un huevo coronado y, además, su carnet de Noruega. Tiene problemas de ego: cree que es un dios.',
  danger:'Tiene antecedentes penales: estuvo en la cárcel 2 veces. Es un tipo peligroso: mejor no tener problemas con él.'},
 {id:'tarotera',n:7,name:'Clarisa Antilef',kinds:['tarotera'],img:'assets/cast600/cast_648_stage.webp',rarity:'poco',
  where:'Jornada 10, siempre.',
  odds:'100 % · garantizado',about:'Visita sin receta que deja una carta de tarot «pa que sepa qué hacer».'},
 {id:'aluminio',n:8,name:'Hernán Zúñiga',kinds:['aluminio'],img:'assets/cast600/cast_641_stage.webp',rarity:'poco',
  where:'Desde la jornada 2: 8 % por jornada y llega seguro la jornada 9.',
  odds:'8 % diario · garantizado el día 9',about:'Llega sin carnet y con teorías propias sobre para qué sirven los documentos de identidad.'},
 {id:'chemy',n:9,name:'Chemy Araucanía',kinds:['chemy'],img:'assets/patients/chemy.webp',rarity:'poco',
  where:'Desde la jornada 3: 12 % por jornada y llega segura la jornada 12.',
  odds:'12 % diario · garantizada el día 12',about:'Viene por su fenbendazol al 25 %. Su receta siempre está en regla, y saluda con un «Muuu».'},
 {id:'eliseo',n:10,name:'Eliseo Quintrel',kinds:['abuelo'],img:'assets/cast600/cast_649_stage.webp',rarity:'rara',
  where:'Una sola vez por partida: aparece cuando el ánimo del QF o el de Charlitos cae por debajo de 60.',
  odds:'100 % si se cumple la condición',about:'El abuelo de la bufanda naranja. No pide nada: reparte dulces para arreglar el día de otros.'},
 {id:'carlos',n:11,name:'Carlos Neira Ibacache',kinds:['specialCarlos'],img:'assets/patients/carlos_sin_lentes_busto.png',rarity:'ultra',
  where:'Solo en jornadas pares: 0,5 % por jornada (1 % la jornada 14).',
  odds:'≈ 3,9 % por campaña de 14 jornadas',about:'Carlos Neira es un químico farmacéutico titulado de la Universidad de La Trasera, dicen que tiene vínculos con el cartel de Andrés Feo. Algunos lo califican como una persona alegre, todos como un apitutado, la verdad creo que ambos tienen razón. Dicen que hizo un juego inspirado en Papers Please, poco le creo.\n\nHizo un estudio sobre las redes sociales, ganó un premio mundial pero realmente a nadie le importa.\n\nTrae una receta de clotiazepam 10 mg de la Dra. Ysela Creyó y un RUT que nunca has visto. Ysela Creyó es un nombre muy curioso para una médico, pero es verdad: existe y tiene su registro SIS al día.'},
 {id:'cifunando',n:12,name:'Cifunando Feruentes Crack',kinds:['cifunando'],img:'assets/patients/cifunando.webp',rarity:'ultra',
  where:'Cualquier jornada, por sorteo diario. Solo puede aparecer una vez por partida.',
  odds:'1 de cada 100.000 partidas (≈ 0,001 %)',about:'Amable, con su receta de clonazepam 2 mg y su carnet en regla. Al final del turno, un problema de efectivo y una propuesta en cartas.'},
 {id:'benjamin',n:13,name:'Benjamín Hidalgo Carrasco',kinds:['underage'],img:'assets/cast600/cast_647_stage.webp',rarity:'poco',
  where:'Aparición aleatoria: desde la jornada 3 puede llegar cualquier día con una receta controlada. Tiene 17 años y siempre es él quien aparece como el menor de edad.',
  odds:'3,5 % por jornada · ≈ 35 % en una campaña de 14 jornadas',about:'Menor de edad con una receta de clotiazepam 10 mg a su nombre. Insiste en que se la den igual. Si lo devuelves, vuelve al día siguiente con su papá.'},
 {id:'oscar',n:14,name:'Óscar Hidalgo Campos',kinds:['minorGuardian'],img:'assets/cast600/cast_626_stage.webp',rarity:'rara',
  where:'Su aparición depende del azar de Benjamín: solo llega el día siguiente a devolver a Benjamín por ser menor de edad. Viene con su hijo.',
  odds:'100 % si devuelves a Benjamín · depende de que el menor llegue primero',about:'Papá de Benjamín. Llega con su carnet y la receta en regla para retirar el medicamento de su hijo. Siempre es el mismo hombre.'},
 {id:'carabineros',n:15,name:'Cabo Azucarinas y Cabo Carahue',kinds:['carabineros'],img:'assets/patients/carabineros.webp',rarity:'poco',
  where:'Una sola visita por partida, desde la jornada 7. No traen receta y no piden nada; te dejan un regalo.',
  odds:'8 % por jornada desde el día 7, sin día límite · ≈ 49 % de verlos hasta el día 14 y ≈ 86 % hasta el día 30',about:'Carabineros de la comisaría del barrio. Azucarinas, el de barba, ama las papas fritas más que su placa; Carahue, el flaco, siempre sonríe, incluso cuando no entiende lo que pasa. Dicen que su patrulla da más vueltas a Nac Monals que al barrio, y que atrapan delincuentes por pura casualidad, casi siempre tropezándose con ellos. Nadie sabe cómo ascendieron a cabo. Pasan a saludar con su «Buenos días, buenas tardes» por si acaso y, si les caes bien, te regalan un Optimus Pan (dicen que vale $500.000; en realidad $5.000). Si te roban, ve a denunciar: no prometen nada, pero a veces resulta. Dicen que una vez persiguieron a un delincuente durante tres cuadras y terminaron invitándolo a comer. Es mentira, pero nadie se atrevió a desmentirlo.'},
 {id:'veniai',n:16,name:'Veniai Rugoso',kinds:['veniai'],img:'assets/patients/veniai.webp',rarity:'poco',
  where:'Una sola visita por partida, en la jornada 11. Trae receta válida de semaglutida 2 mg/1,5 mL y su DNI español.',
  odds:'Aparece siempre en la jornada 11 · es el único personaje de nacionalidad española del juego',about:'Viajero llegado desde Madrid con una mirada enorme, voz tranquila y un DNI impecable. Es el único español que ha pisado la farmacia. Dice «vale» cada tres palabras, pregunta si el jamón serrano viene en la sección de vitaminas y asegura que en España la semaglutida se vende «en cualquier esquina». Eso sí: viene con receta, y en regla.'},
 {id:'trag-casa',n:17,name:'Rigoberto Cárcamo',kinds:[],img:'assets/cast600/cast_1178_stage.webp',rarity:'rara',
  where:'Desde la jornada 9, por sorteo diario. Trae una receta de un talonario robado.',
  odds:'≈ 6 % por jornada, más si descuidas las recetas · llegan los 4 en una partida larga',about:'Un padre de familia cansado, con un sobre de papeles bajo el brazo y la compra del día en una bolsa. Habla bajito, evita la mirada y repite que solo viene «por lo de la receta». Si se la despachas, esa noche una ambulancia llega a su calle.'},
 {id:'trag-cuarto',n:18,name:'Marcela Peñailillo',kinds:[],img:'assets/cast600/cast_1179_stage.webp',rarity:'rara',
  where:'Desde la jornada 9, por sorteo diario. Su receta la firma un médico que no existe.',
  odds:'≈ 6 % por jornada, más si descuidas las recetas · llegan los 4 en una partida larga',about:'Llega con el delantal del trabajo todavía puesto, un cuaderno de colegio asomando del bolso y la mirada en el reloj. Siempre va apurada. Si la receta falsa sale de tu mostrador, una mochila queda para siempre sobre una silla.'},
 {id:'trag-pasillo',n:19,name:'Hortensia Leiva',kinds:[],img:'assets/cast600/cast_1180_stage.webp',rarity:'rara',
  where:'Desde la jornada 9, por sorteo diario. Su receta la firma un médico que no existe.',
  odds:'≈ 6 % por jornada, más si descuidas las recetas · llegan los 4 en una partida larga',about:'Señora mayor de bufanda tejida, con un cuaderno de apuntes y varios papeles doblados. Pregunta todo dos veces y no confía en nadie, salvo en el papel. Una receta falsa puede terminar en un pasillo de urgencias.'},
 {id:'trag-mesa',n:20,name:'Matías Orellana',kinds:[],img:'assets/cast600/cast_1181_stage.webp',rarity:'rara',
  where:'Desde la jornada 9, por sorteo diario. Trae una receta de un talonario robado.',
  odds:'≈ 6 % por jornada, más si descuidas las recetas · llegan los 4 en una partida larga',about:'Joven de ojeras profundas y ropa arrugada, con una mano en el bolsillo y la vista siempre en otra parte. Su receta viene de folios robados; el medicamento no debe salir de la farmacia.'},
 {id:'gordon',n:21,name:'Gordon Degadillo Barriga',kinds:['gordon'],img:'assets/patients/gordon_1.webp',rarity:'rara',
  where:'Desde la jornada 14: llega una vez cada 3 jornadas, 7 visitas en total. Siempre trae receta cheque válida de la Dra. Alice Grooming.',
  odds:'100 % · se registra en su 7.ª y última visita',about:'Estadounidense, hijo de padres chilenos; llegó a Chile a los 17 años. Toma fentermina 18,75 mg y, a mitad de camino, sube a 37,5 mg. Su receta es siempre auténtica y la consulta la confirma por teléfono. Con cada visita se ve distinto, pero trae siempre el mismo carnet, con la foto de su primera versión: la huella siempre coincide.'},
];
function albumIdForKind(kind){for(const a of ALBUM)if(a.kinds.includes(kind))return a.id;return null}
function albumCount(){const m=meta();return ALBUM.filter(a=>m.album[a.id]).length}
function metaSeePatient(p){
 if(!game||game.tutorial||!p||p.metaSeen)return;
 p.metaSeen=true;
 const m=meta();let dirty=false;
 const nat=p.nationalityCode;
 if(nat&&!m.stats.nations.includes(nat)){m.stats.nations.push(nat);dirty=true}
 let id=p.albumId||albumIdForKind(p.kind);
 if(id==='gordon'&&(game.specialEvents?.gordonVisits||0)<GORDON_VISITS)id=null; // su estampa aparece en la última visita
 if(id){
  const a=ALBUM.find(x=>x.id===id),e=m.album[id];dirty=true;
  if(e&&e.cheat){delete e.cheat;e.n=1;e.last=game.day;m.fresh[id]=true}
  else if(e){e.n=(e.n||1)+1;e.last=game.day}
  else{
   m.album[id]={n:1,day:game.day,at:Date.now(),last:game.day};m.fresh[id]=true;
   dayStats().newStickers.push(id);
   // La alerta salta DESPUÉS de atender al paciente (metaAfterPatient), para no delatar que es especial.
   p.stickerToast=`✦ ¡NUEVA ESTAMPA! Nº ${String(a.n).padStart(2,'0')} · ${a.name}`;
  }
  if(id==='cifunando')achGrant('maestro-bolsillomon');
 }
 if(dirty)metaSave();
 if(!p.stickerToast)checkAchievements();
}

// ---------- Logros ----------
const ACHIEVEMENTS=[
 {id:'aprendiz',name:'Aprendiz de farmacia',desc:'Completa el turno de práctica del día 0 con todos sus temas.',tier:'bronce',icon:'✎',test:()=>false},
 {id:'primera-atencion',name:'Primera atención',desc:'Atiende correctamente a tu primer paciente.',tier:'bronce',icon:'✚',prog:c=>[c.ok,1]},
 {id:'mano-firme',name:'Mano firme',desc:'Suma 10 atenciones correctas en una partida.',tier:'bronce',icon:'✎',prog:c=>[c.ok,10]},
 {id:'quimico-de-barrio',name:'Químico de barrio',desc:'Suma 50 atenciones correctas en una partida.',tier:'plata',icon:'⚕',prog:c=>[c.ok,50]},
 {id:'cien-recetas',name:'Cien recetas',desc:'Suma 100 atenciones correctas en una partida.',tier:'oro',icon:'★',prog:c=>[c.ok,100]},
 {id:'racha-10',name:'Racha limpia',desc:'Encadena 10 decisiones correctas seguidas.',tier:'bronce',icon:'≫',prog:c=>[c.streak,10]},
 {id:'racha-25',name:'Imparable',desc:'Encadena 25 decisiones correctas seguidas.',tier:'plata',icon:'⇉',prog:c=>[c.streak,25]},
 {id:'jornada-impecable',name:'Jornada impecable',desc:'Cierra una jornada con al menos 3 atenciones, sin errores ni multas.',tier:'bronce',icon:'☼'},
 {id:'tres-impecables',name:'Hat-trick',desc:'Cierra 3 jornadas impecables en una misma partida.',tier:'plata',icon:'☼☼',prog:c=>[c.perfect,3]},
 {id:'libros-al-dia',name:'Libros al día',desc:'Cobra el bono por dejar el libro de movimientos al día.',tier:'bronce',icon:'▤'},
 {id:'ojo-de-aguila',name:'Ojo de águila',desc:'Realiza una denuncia o reporte procedente.',tier:'bronce',icon:'◉',prog:c=>[c.reports,1]},
 {id:'cazafalsos',name:'Cazafalsos',desc:'Realiza 5 denuncias o reportes procedentes en una partida.',tier:'plata',icon:'⚑',prog:c=>[c.reports,5]},
 {id:'brazo-de-la-ley',name:'Brazo de la ley',desc:'Denuncia a la policía un documento falso, con fundamento.',tier:'plata',icon:'⚖',prog:c=>[c.police,1]},
 {id:'una-semana',name:'Una semana en pie',desc:'Cierra la jornada 7.',tier:'bronce',icon:'7'},
 {id:'dos-semanas',name:'Dos semanas',desc:'Cierra la jornada 14.',tier:'plata',icon:'14'},
 {id:'treinta',name:'Treinta jornadas',desc:'Cierra la jornada 30.',tier:'oro',icon:'30'},
 {id:'retiro-limpio',name:'Retiro bien hecho',desc:'El día del retiro del clotiazepam, reporta correctamente todas las recetas afectadas.',tier:'plata',icon:'☎'},
 {id:'carlitos-primero',name:'Charlitos primero',desc:'Cierra una jornada con el ánimo de Charlitos en 90 o más.',tier:'plata',icon:'♥'},
 {id:'cuentas-claras',name:'Cuentas claras',desc:'Cierra una jornada, desde la 5, sin deudas.',tier:'plata',icon:'$'},
 {id:'vecino-querido',name:'Vecino querido',desc:'Junta 5 regalos de pacientes.',tier:'bronce',icon:'♢',prog:c=>[c.gifts,5]},
 {id:'sin-fronteras',name:'Farmacia sin fronteras',desc:'Atiende pacientes de 6 nacionalidades distintas.',tier:'plata',icon:'✈',prog:c=>[c.nations,6]},
 {id:'ciudadano-mundo',name:'Ciudadano del mundo',desc:'Atiende pacientes de las 14 nacionalidades del juego.',tier:'oro',icon:'◍',prog:c=>[c.nations,14]},
 {id:'primera-estampa',name:'Primera estampa',desc:'Descubre tu primera estampa del álbum.',tier:'bronce',icon:'▦',prog:c=>[c.album,1]},
 {id:'coleccionista',name:'Coleccionista',desc:'Descubre 6 estampas del álbum.',tier:'plata',icon:'▩',prog:c=>[c.album,6]},
 {id:'album-completo',name:'Álbum completo',desc:'Descubre todas las estampas del álbum.',tier:'oro',icon:'✦',prog:c=>[c.album,ALBUM.length]},
 {id:'consecuencias',name:'Todo tiene consecuencias',desc:'Llega a un final de partida.',tier:'bronce',icon:'⌛',test:c=>c.over},
 {id:'maestro-bolsillomon',name:'Maestro Bolsillomón',desc:'Encuentra al chico que regala la carta.',tier:'especial',hidden:true,icon:'❖'},
 {id:'pago-en-cartas',name:'Pago en cartas',desc:'Acepta una carta Bolsillomón como medio de pago.',tier:'especial',hidden:true,icon:'✧',test:c=>c.pudu},
 {id:'rico-por-una-carta',name:'Rico por una carta',desc:'Vende la carta Pudú Brasa por $2.000.000.',tier:'especial',hidden:true,icon:'$$'},
 {id:'soy-celiaco',name:'Soy celiaco',desc:'Descarta el Optimus Pan que te regalan los cabos.',tier:'especial',hidden:true,icon:'🍞'},
 {id:'robado',name:'Bienvenido al barrio',desc:'Sufre un robo en la farmacia.',tier:'bronce',icon:'☠',test:()=>false},
 {id:'asegurado',name:'Mejor prevenir',desc:'Contrata el seguro o la alarma.',tier:'bronce',icon:'☂',test:()=>false},
 {id:'alarma-sono',name:'¡Suena la alarma!',desc:'Frustra un robo con la alarma de la farmacia.',tier:'plata',icon:'♪',test:()=>false},
 {id:'cabos-al-rescate',name:'Los cabos al rescate',desc:'Recupera dinero robado gracias a los carabineros.',tier:'especial',hidden:true,icon:'✪'}
];
function achCtx(){
 const m=meta();
 return {ok:Number(game?.successfulAttentions)||0,streak:Number(game?.maxOkStreak)||0,perfect:Number(game?.perfectDays)||0,
  reports:Number(game?.correctReports)||0,police:Number(game?.policeOk)||0,gifts:(game?.gifts||[]).length,
  nations:m.stats.nations.length,album:ALBUM.filter(a=>meta().album[a.id]&&!meta().album[a.id].cheat).length,over:Boolean(game?.gameOver),
  pudu:(game?.gifts||[]).some(g=>g.item===PUDU_CARD)};
}
function achCount(){const m=meta();return ACHIEVEMENTS.filter(a=>m.ach[a.id]).length}
function achGrant(id){
 if(game?.cheated)return false;
 const a=ACHIEVEMENTS.find(x=>x.id===id);if(!a)return false;
 const m=meta();if(m.ach[id])return false;
 m.ach[id]={day:game?.day||0,at:Date.now()};metaSave();
 if(game&&!game.tutorial)dayStats().newAch.push(id);
 metaToast('★ LOGRO: '+a.name);
 return true;
}
function checkAchievements(){
 if(!game||game.tutorial||game.cheated)return;
 const c=achCtx(),m=meta();
 for(const a of ACHIEVEMENTS){
  if(m.ach[a.id])continue;
  const ok=a.test?a.test(c):a.prog?a.prog(c)[0]>=a.prog(c)[1]:false;
  if(ok)achGrant(a.id);
 }
}
function metaTick(){
 if(!game||game.tutorial)return;
 if(game.scene==='counter'){const p=game.patients?.[game.patientIndex];if(p)metaSeePatient(p)}
 checkAchievements();
}

// ---------- Estadísticas de la jornada ----------
function newDayStats(){return {attended:0,correct:0,wrong:0,dispensed:0,returned:0,reported:0,visits:0,seq:[],newStickers:[],newAch:[],perfect:false}}
function dayStats(){
 if(!game)return newDayStats();
 if(!game.dayStats||typeof game.dayStats!=='object')game.dayStats=newDayStats();
 for(const k of ['seq','newStickers','newAch'])if(!Array.isArray(game.dayStats[k]))game.dayStats[k]=[];
 return game.dayStats;
}
function metaAfterPatient(p,decision,correct,reportCategory){
 if(!game||game.tutorial)return;
 const s=dayStats(),paper=isPaperEvent(p);
 s.attended++;
 if(paper)s.visits++;
 else{
  if(decision==='dispense')s.dispensed++;else if(decision==='return')s.returned++;else s.reported++;
  if(correct){s.correct++;game.okStreak=(game.okStreak||0)+1;game.maxOkStreak=Math.max(game.maxOkStreak||0,game.okStreak)}
  else{s.wrong++;game.okStreak=0}
 }
 s.seq.push({k:paper?'visit':correct?'ok':'bad',name:String(p.name||'Paciente'),dec:decision,exp:game.patientResult?.expected||'',rr:game.patientResult?.returnReason||'',reasons:[]});
 if(p.stickerToast){metaToast(p.stickerToast);delete p.stickerToast}
 if(reportCategory&&correct){game.correctReports=(game.correctReports||0)+1;if(reportCategory==='police-id')game.policeOk=(game.policeOk||0)+1}
 if(p.eventRecall===true&&correct&&decision==='seremi')p.recallOk=true;
 checkAchievements();
}
function metaAfterClose(){
 if(!game||game.tutorial)return;
 const s=dayStats();
 game.dayHistory=(Array.isArray(game.dayHistory)?game.dayHistory:[]).filter(x=>x&&x.day!==game.day);
 game.dayHistory.push({day:game.day,cash:game.cash,qf:game.moodQf,carlitos:game.moodCarlitos,correct:s.correct,wrong:s.wrong,attended:s.attended,fines:game.finesToday||0,income:game.dayIncome||0});
 s.perfect=s.attended>=3&&s.wrong===0&&!(game.finesToday>0);
 if(s.perfect){game.perfectDays=(game.perfectDays||0)+1;achGrant('jornada-impecable')}
 if(game.dayBonus>0)achGrant('libros-al-dia');
 if(game.day>=7)achGrant('una-semana');
 if(game.day>=14)achGrant('dos-semanas');
 if(game.day>=30)achGrant('treinta');
 if(game.moodCarlitos>=90)achGrant('carlitos-primero');
 if(game.day>=5&&game.debt<=0)achGrant('cuentas-claras');
 const rec=(game.patients||[]).filter(x=>x.eventRecall===true);
 if(game.day===PHONE_BROKEN_DAY&&rec.length>0&&rec.every(x=>x.recallOk===true))achGrant('retiro-limpio');
 checkAchievements();
}
function metaAfterPay(){
 const h=Array.isArray(game?.dayHistory)?game.dayHistory:[];const e=h.find(x=>x.day===game.day);
 if(e){e.cash=game.cash;e.qf=game.moodQf;e.carlitos=game.moodCarlitos}
}

// ---------- Gráficos SVG ----------
function kPesos(v){const a=Math.abs(v);const s=a>=1000?(a/1000).toFixed(a%1000===0?0:1).replace('.',',')+'k':String(Math.round(a));return (v<0?'−':'')+'$'+s}
function metaLineChart(days,series,o={}){
 const W=480,H=176,L=48,R=92,T=14,B=26;
 const all=series.flatMap(s=>s.vals).filter(Number.isFinite);
 if(!days.length||!all.length)return '<p class="tiny ds-empty">Todavía no hay datos suficientes.</p>';
 let lo=o.min!=null?o.min:Math.min(...all),hi=o.max!=null?o.max:Math.max(...all);
 if(lo===hi){lo-=1;hi+=1}
 if(o.min==null)lo-=(hi-lo)*.12;
 if(o.max==null)hi+=(hi-lo)*.12;
 const fmt=o.fmt||(v=>String(Math.round(v)));
 const X=i=>days.length===1?L+(W-L-R)/2:L+(W-L-R)*i/(days.length-1);
 const Y=v=>T+(H-T-B)*(1-(v-lo)/(hi-lo));
 const grid=[0,1,2].map(i=>{const v=lo+(hi-lo)*i/2,y=Y(v);return `<line x1="${L}" x2="${W-R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" class="ds-grid"/><text x="${L-6}" y="${(y+3).toFixed(1)}" text-anchor="end" class="ds-axis">${escapeText(fmt(v))}</text>`}).join('');
 const step=days.length>12?2:1;
 const xl=days.map((d,i)=>i%step===0||i===days.length-1?`<text x="${X(i).toFixed(1)}" y="${H-8}" text-anchor="middle" class="ds-axis">${d}</text>`:'').join('');
 let ends=[];
 const lines=series.map(s=>{
  const pts=s.vals.map((v,i)=>Number.isFinite(v)?[X(i),Y(v),v]:null).filter(Boolean);
  if(!pts.length)return '';
  const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const last=pts[pts.length-1];ends.push({y:last[1],x:last[0],s,v:last[2]});
  return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i===pts.length-1?4.5:3}" fill="${s.color}" stroke="#1d2a23" stroke-width="1.5"/>`).join('')}`;
 }).join('');
 ends.sort((a,b)=>a.y-b.y);
 for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<13)ends[i].y=ends[i-1].y+13;
 const labels=ends.map(e=>`<text x="${(e.x+9).toFixed(1)}" y="${(e.y+3.5).toFixed(1)}" class="ds-end" fill="${e.s.color}">${o.endName===false?'':escapeText(e.s.name)+' '}${escapeText(fmt(e.v))}</text>`).join('');
 const desc=series.map(s=>`${s.name}: ${s.vals.filter(Number.isFinite).map(fmt).join(', ')}`).join('. ');
 return `<svg class="ds-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeText((o.label||'Gráfico')+'. Jornadas '+days.join(', ')+'. '+desc)}"><title>${escapeText(o.label||'Gráfico')}</title>${grid}${xl}${lines}${labels}</svg>`;
}

function daySummaryGrade(s,fines){
 const dec=s.correct+s.wrong;
 if(!s.attended)return {t:'JORNADA TRANQUILA',c:'neutral'};
 if(s.perfect)return {t:'JORNADA IMPECABLE',c:'good'};
 const acc=dec?s.correct/dec:1;
 if(acc>=.75&&!(fines>0))return {t:'BUENA JORNADA',c:'good'};
 if(acc>=.5)return {t:'JORNADA IRREGULAR',c:'warn'};
 return {t:'JORNADA COMPLICADA',c:'bad'};
}
function daySummaryHtml(){
 const s=dayStats(),hist=(Array.isArray(game.dayHistory)?game.dayHistory:[]).filter(x=>x&&Number.isFinite(x.day)).sort((a,b)=>a.day-b.day);
 const fines=game.finesToday||0,dec=s.correct+s.wrong,pct=dec?Math.round(s.correct/dec*100):null;
 const grade=daySummaryGrade(s,fines);
 const strip=s.seq.length?s.seq.map((x,i)=>`<button type="button" class="ds-dot ${x.k}${ui.dsDetail===i?' sel':''}" data-action="ds-detail" data-i="${i}" title="${escapeText(`${i+1}. ${x.name}`)}" aria-label="${escapeText(`Paciente ${i+1}: ${x.name}, ${x.k==='ok'?'correcto':x.k==='bad'?'incorrecto':'visita sin receta'}`)}">${x.k==='ok'?'✓':x.k==='bad'?'✗':'•'}</button>`).join(''):'<span class="tiny">Hoy no se registraron atenciones.</span>';
 const DEC={dispense:'dispensaste',return:'devolviste la receta',police:'avisaste a Carabineros',seremi:'notificaste a la SEREMI',retain:'retuviste la receta','keep-paper':'guardaste el papel'},EXP={dispense:'dispensar',return:'devolver',police:'avisar a Carabineros',seremi:'notificar a la SEREMI',retain:'retener la receta'};
 const dx=Number.isInteger(ui.dsDetail)?s.seq[ui.dsDetail]:null;
 const detail=dx?`<div class="ds-detail ${dx.k}"><b>${escapeText(dx.name)}</b>: ${escapeText(DEC[dx.dec]||dx.dec)}.${dx.k==='ok'?' <span class="good">Decisión correcta.</span>':dx.k==='bad'?` <span class="danger">Lo correcto era ${escapeText(EXP[dx.exp]||'actuar de otra forma')}.</span>${(dx.reasons||[]).map(r=>`<p class="small">• ${escapeText(REVIEW_RISKS[r]||r)}</p>`).join('')}`:' Visita sin receta.'}${dx.rr?`<p class="small">Motivo de devolución registrado: ${escapeText(returnReasonLabel(dx.rr))}.</p>`:''}</div>`:'<p class="tiny ds-note">Toca un ✓ o un ✗ para ver el detalle.</p>';
 const parts=[['Dispensadas',s.dispensed,'g'],['Devueltas',s.returned,'a'],['Denunciadas o retenidas',s.reported,'b'],['Visitas sin receta',s.visits,'n']];
 const tot=parts.reduce((t,x)=>t+x[1],0);
 const bar=tot?`<div class="ds-stack" role="img" aria-label="${escapeText(parts.map(x=>`${x[0]}: ${x[1]}`).join(', '))}">${parts.filter(x=>x[1]).map(x=>`<span class="ds-seg ${x[2]}" style="flex:${x[1]}">${x[1]}</span>`).join('')}</div><div class="ds-legend">${parts.map(x=>`<span><i class="ds-sw ${x[2]}"></i>${x[0]} <b>${x[1]}</b></span>`).join('')}</div>`:'<p class="tiny">Sin movimientos que mostrar.</p>';
 const wage=Math.max(0,(game.dayIncome||0)-(game.dayBonus||0)-(game.dayCommissionPaid||0));
 const net=(game.dayIncome||0)-fines;
 const days=hist.map(x=>x.day);
 const cashChart=metaLineChart(days,[{name:'Efectivo',color:'#e3b25f',vals:hist.map(x=>x.cash)}],{fmt:kPesos,endName:false,label:'Efectivo al cierre de cada jornada'});
 const moodChart=metaLineChart(days,[{name:'QF',color:'#8fd0a0',vals:hist.map(x=>x.qf)},{name:'Charlitos',color:'#7fb7e0',vals:hist.map(x=>x.carlitos)}],{min:0,max:100,label:'Ánimo del químico y de Charlitos al cierre'});
 const stickers=s.newStickers.map(id=>ALBUM.find(a=>a.id===id)).filter(Boolean);
 const achs=s.newAch.map(id=>ACHIEVEMENTS.find(a=>a.id===id)).filter(Boolean);
 const news=(stickers.length||achs.length)?`<div class="ds-card ds-news"><h3>NOVEDADES DE HOY</h3><div class="ds-news-row">${stickers.map(a=>`<span class="ds-chip st"><img src="${assetUrl(a.img)}" alt="" draggable="false">Estampa Nº ${String(a.n).padStart(2,'0')} · ${escapeText(a.name)}</span>`).join('')}${achs.map(a=>`<span class="ds-chip ach">★ ${escapeText(a.name)}</span>`).join('')}</div></div>`:'';
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Resumen de jornada"><div class="modal summary-modal">
 <div class="section-head"><h2>▤ RESUMEN DE JORNADA · DÍA ${z(game.day)}</h2></div>
 <div class="ds-hero ${grade.c}"><b>${grade.t}</b><span>${escapeText(dateOf(game.day))} · ${s.attended} atención${s.attended===1?'':'es'}${game.maxOkStreak?` · mejor racha: ${game.maxOkStreak}`:''}</span></div>
 <div class="ds-kpis">
  <div class="ds-kpi"><small>ATENDIDOS</small><strong>${s.attended}</strong></div>
  <div class="ds-kpi"><small>ACIERTOS</small><strong>${pct===null?'—':pct+' %'}</strong><em>${s.correct} de ${dec}</em></div>
  <div class="ds-kpi ${fines>0?'neg':''}"><small>MULTAS</small><strong>${pesos(fines)}</strong></div>
  <div class="ds-kpi${game.debt>0&&game.cash-game.debt<0?' neg':''}"><small>${game.debt>0?'SALDO (CRÉDITO)':'EFECTIVO'}</small><strong>${pesos(game.debt>0?game.cash-game.debt:game.cash)}</strong></div>
 </div>
 <div class="ds-card"><h3>PACIENTE POR PACIENTE</h3><div class="ds-strip">${strip}</div>${detail}<p class="tiny ds-note">✓ correcto · ✗ incorrecto · • visita sin receta</p></div>
 <div class="ds-grid2">
  <div class="ds-card"><h3>CÓMO RESOLVISTE</h3>${bar}</div>
  <div class="ds-card"><h3>DINERO DEL TURNO</h3>
   <div class="money-line"><span>Sueldo</span><strong class="good">+${pesos(wage)}</strong></div>${(game.dayCommissionPaid||0)>0?`<div class="money-line"><span>Comisión por despachos</span><strong class="good">+${pesos(game.dayCommissionPaid)}</strong></div>`:''}
   <div class="money-line"><span>Bono por libros</span><strong class="good">+${pesos(game.dayBonus||0)}</strong></div>
   <div class="money-line"><span>Multas</span><strong class="${fines>0?'danger':''}">−${pesos(fines)}</strong></div>
   <div class="money-line"><span><b>Resultado del turno</b></span><strong>${pesos(net)}</strong></div>
   <p class="tiny ds-note">Gastos del hogar por pagar: ${pesos(game.dayExpenses||0)}</p></div>
 </div>
 <div class="ds-grid2">
  <div class="ds-card"><h3>EFECTIVO POR JORNADA</h3>${cashChart}</div>
  <div class="ds-card"><h3>ÁNIMO POR JORNADA</h3>${moodChart}</div>
 </div>
 ${news}
 <div class="btn-row">${btn('CONTINUAR','close-modal','green')}</div></div></div>`;
}

// ---------- Álbum y logros (ventanas) ----------
function stickerHtml(a,mode='grid'){
 const e=meta().album[a.id],num=String(a.n).padStart(2,'0');
 const imgSrc=assetUrl(a.img);
 if(!e){
  return `<div class="sticker locked r-${a.rarity}" role="img" aria-label="Estampa número ${num}, todavía no descubierta"><span class="st-num">Nº ${num}</span><div class="st-art" aria-hidden="true"><img src="${imgSrc}" alt="" draggable="false" loading="lazy"><b class="st-q">?</b></div><div class="st-name">? ? ?</div><span class="st-rar">?</span></div>`;
 }
 const fresh=meta().fresh[a.id];
 const inner=`<span class="st-num">Nº ${num}</span>${a.danger?'<i class="st-warn" title="Peligroso: antecedentes penales" aria-label="Peligroso: antecedentes penales">⚠</i>':''}${fresh&&mode!=='big'?'<i class="st-new">¡NUEVA!</i>':''}<div class="st-art"><img src="${imgSrc}" alt="${escapeText(a.name)}" draggable="false" loading="lazy"></div><div class="st-name">${escapeText(a.name)}</div><span class="st-rar">${RARITY_LABEL[a.rarity]}</span>`;
 if(mode==='big')return `<div class="sticker got big r-${a.rarity}">${inner}</div>`;
 return `<button class="sticker got r-${a.rarity}" data-action="album-open" data-id="${a.id}" aria-label="Estampa ${num}: ${escapeText(a.name)}. Ver ficha.">${inner}</button>`;
}
function albumModalHtml(){
 const got=albumCount(),total=ALBUM.length;
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Álbum de pacientes"><div class="modal album-modal">
 <div class="section-head"><h2>▦ ÁLBUM DE PACIENTES</h2><button class="smallbtn" data-action="meta-close">✕ CERRAR</button></div>
 <div class="album-progress"><b>${got} / ${total} estampas</b><div class="meta-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${got}"><span style="width:${Math.round(got/total*100)}%"></span></div></div>
 <p class="tiny album-hint">Cada paciente especial que atiendas pega su estampa en el álbum. Toca una estampa descubierta para ver su ficha: cuándo aparece y con qué probabilidad.</p>
 <p class="tiny album-hint"><b>Rareza:</b> COMÚN = llega seguro en la primera semana · POCO COMÚN = seguro entre las jornadas 8 y 14, o con 35–50 % de probabilidad · RARA = depende del azar o de cómo juegues, o llega tarde · ULTRA RARA = menos de un 5 % por partida.</p>
 <div class="album-grid">${ALBUM.map(a=>stickerHtml(a)).join('')}</div>
 ${got===total?'<p class="album-done">✦ ¡Álbum completo! Eres el químico más observador del barrio.</p>':''}
 </div></div>`;
}
// ---------- Carnet de cada personaje en el álbum ----------
const ALBUM_ID_CARDS={
 tuguel:{kind:'tuguelExpired',code:'CL',surname:'PAGABA',names:'TUGUEL',doc:'2018743602',sex:'M',birth:'14/07/1993',issued:'22/10/2018',expires:'22/10/2026',nat:'CHILENO',run:rutFmt(19876543),note:'Su cédula auténtica está vencida.'},
 sicolas:{kind:'sicolasMuros',code:'CL',surname:'MUROS',names:'SICOLÁS',doc:'1987654321',sex:'M',birth:'05/06/1997',issued:'11/03/2022',expires:'11/03/2030',nat:'CHILENO',run:rutFmt(20115438)},
 rufus:{special:'rufus'},
 club:{kind:'clubNocturno',code:'NO',surname:'EGG',names:'PRÍNCIPE',doc:'03069845912',sex:'M',birth:'03.06.1998',issued:'12.03.2023',expires:'12.03.2031',nat:'NORSK'},
 chemy:{kind:'chemy',code:'CL',surname:'ARAUCANÍA',names:'CHEMY',doc:'1654321987',sex:'F',birth:'12/03/2001',issued:'08/05/2022',expires:'08/05/2030',nat:'CHILENA',run:rutFmt(20654321)},
 carlos:{kind:'specialCarlos',code:'CL',surname:'NEIRA IBACACHE',names:'CARLOS',doc:'1000000001',sex:'M',birth:'14/08/2000',issued:'20/01/2022',expires:'20/01/2030',nat:'CHILENO',run:'00.000.001-Z'},
 cifunando:{kind:'cifunando',code:'CL',surname:'FERUENTES CRACK',names:'CIFUNANDO',doc:'1777888999',sex:'M',birth:'14/05/2001',issued:'03/09/2021',expires:'03/09/2029',nat:'CHILENO',run:rutFmt(20777888)},
 veniai:{kind:'veniai',code:'ES',surname:'RUGOSO',names:'VENIAI',doc:'48217396Z',sex:'M',birth:'21/09/1988',issued:'07/12/2022',expires:'07/12/2030',nat:'ESPAÑOL'},
 'trag-casa':{kind:'stolen',cat:1178,code:'CL',surname:'CÁRCAMO NÚÑEZ',names:'RIGOBERTO',doc:'1318420577',sex:'M',birth:'17/06/1985',issued:'14/02/2022',expires:'14/02/2030',nat:'CHILENO',run:rutFmt(14820533)},
 'trag-cuarto':{kind:'fakeDoctor',cat:1179,code:'CL',surname:'PEÑAILILLO VARGAS',names:'MARCELA',doc:'1420663188',sex:'F',birth:'02/09/1987',issued:'09/06/2021',expires:'09/06/2029',nat:'CHILENA',run:rutFmt(15733044)},
 'trag-pasillo':{kind:'fakeDoctor',cat:1180,code:'CL',surname:'LEIVA CONTRERAS',names:'HORTENSIA',doc:'1099317420',sex:'F',birth:'21/03/1955',issued:'03/11/2018',expires:'03/11/2026',nat:'CHILENA',run:rutFmt(6330941)},
 'trag-mesa':{kind:'stolen',cat:1181,code:'CL',surname:'ORELLANA BUSTOS',names:'MATÍAS',doc:'1521774309',sex:'M',birth:'08/11/1997',issued:'21/09/2023',expires:'21/09/2031',nat:'CHILENO',run:rutFmt(20118475)},
 gordon:{kind:'gordon',code:'US',surname:'DEGADILLO BARRIGA',names:'GORDON',doc:'532018744',sex:'M',birth:'14/03/1990',issued:'10/05/2022',expires:'10/05/2030',nat:'ESTADOUNIDENSE',note:'Siempre trae este carnet, con la foto de su primera versión.'}
};
const ALBUM_NO_CARD={
 'don-victor':'Don Invictus no porta ningún documento. Nadie sabe de dónde viene.',
 nomeh:'No-Meh Wei no trae carnet: solo entrega un papel escrito en chino.',
 tarotera:'Clarisa Antilef no muestra documentos: solo deja una carta de tarot.',
 aluminio:'Hernán Zúñiga se niega a mostrar su carnet.',
 eliseo:'Eliseo Quintrel no trae carnet, solo dulces.',
 benjamin:'Su carnet no tiene un diseño especial en el juego.',
 oscar:'Su carnet no tiene un diseño especial en el juego.',
 carabineros:'Los cabos no traen documentos: se identifican con su placa.'
};
function albumCardIdHtml(a){
 const c=ALBUM_ID_CARDS[a.id];
 if(!c){const t=ALBUM_NO_CARD[a.id];return t?`<div class="album-id"><b>CARNET</b><p class="album-id-none">${escapeText(t)}</p></div>`:''}
 let inner='';
 try{
  if(c.special==='rufus')inner=rufusCardHtml(false);
  else{
   const p={kind:c.kind,face:c.sex==='F'?'female':'male',portraitSeed:4242,catalogId:c.cat,name:`${c.names} ${c.surname}`,firstNames:c.names,surnames:c.surname,documentNumber:c.doc,rut:c.run||c.doc};
   inner=idTemplateHtml(p,c.code,{surname:c.surname,names:c.names,doc:c.doc,sex:c.sex,birth:c.birth,nat:c.nat,issued:c.issued,expires:c.expires,run:c.run||''})
    .replace(/ draggable /,' ').replace(/data-drag="id"/,'').replace(/title="[^"]*"/,'').replace(/aria-label="[^"]*"/,`aria-label="Carnet de ${escapeText(a.name)}"`);
  }
 }catch(e){return ''}
 return `<div class="album-id"><b>CARNET</b>${inner}${c.note?`<p class="album-id-note">${escapeText(c.note)}</p>`:''}</div>`;
}
function albumCardHtml(){
 const idx=Math.max(0,ALBUM.findIndex(a=>a.id===ui.albumCard)),a=ALBUM[idx],m=meta(),e=m.album[a.id];
 if(!e)return albumModalHtml();
 const found=ALBUM.filter(x=>m.album[x.id]),pos=found.findIndex(x=>x.id===a.id);
 const prev=found[(pos-1+found.length)%found.length],next=found[(pos+1)%found.length];
 const times=e.n||1;
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Ficha de ${escapeText(a.name)}"><div class="modal album-modal album-detail">
 <div class="section-head"><h2>▦ FICHA DE ESTAMPA</h2><button class="smallbtn" data-action="meta-close">✕ CERRAR</button></div>
 <div class="album-card-body">
  <div class="album-card-art">${stickerHtml(a,'big')}${albumCardIdHtml(a)}</div>
  <div class="album-card-info">
   <h3>${escapeText(a.name)}</h3>
   <div class="album-data"><b>RAREZA</b><span class="rar-chip r-${a.rarity}">${RARITY_LABEL[a.rarity]}</span></div>
   <div class="album-data"><b>CONDICIÓN DE APARICIÓN</b><span>${escapeText(a.where)}</span></div>
   <div class="album-data"><b>PROBABILIDAD</b><span>${escapeText(a.odds)}</span></div>
   <div class="album-data"><b>QUIÉN ES</b><span>${escapeText(a.about).replace(/\n\n/g,'<br><br>')}</span></div>${a.danger?`<div class="album-data album-danger"><b>⚠ ANTECEDENTES PENALES</b><span>${escapeText(a.danger)}</span></div>`:''}
   <div class="album-data"><b>TU REGISTRO</b><span>Atendido ${times} ${times===1?'vez':'veces'} · visto por primera vez en la jornada ${e.day}</span></div>
  </div>
 </div>
 <div class="btn-row">${found.length>1?`<button class="btn dark" data-action="album-open" data-id="${prev.id}">‹ ANTERIOR</button>`:''}${btn('VOLVER AL ÁLBUM','album-back','cream')}${found.length>1?`<button class="btn dark" data-action="album-open" data-id="${next.id}">SIGUIENTE ›</button>`:''}</div>
 </div></div>`;
}
function achievementsModalHtml(){
 const m=meta(),got=achCount(),total=ACHIEVEMENTS.length,c=achCtx();
 const cards=ACHIEVEMENTS.map(a=>{
  const e=m.ach[a.id];
  if(!e&&a.hidden)return `<div class="ach locked secret"><span class="ach-icon" aria-hidden="true">?</span><div><b>LOGRO SECRETO</b><p>Sigue jugando para descubrirlo.</p></div></div>`;
  let prog='';
  if(!e&&a.prog){const [cur,goal]=a.prog(c),w=Math.max(0,Math.min(100,Math.round(cur/goal*100)));prog=`<div class="meta-bar small" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(cur,goal)}"><span style="width:${w}%"></span></div><small>${Math.min(cur,goal)} / ${goal}</small>`}
  return `<div class="ach ${e?'done':'locked'} t-${a.tier}"><span class="ach-icon" aria-hidden="true">${e?a.icon:'○'}</span><div><b>${escapeText(a.name)}</b><p>${escapeText(a.desc)}</p>${e?`<small class="ach-when">✓ Desbloqueado${e.day?` · jornada ${e.day}`:''}</small>`:prog}</div></div>`;
 }).join('');
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Logros"><div class="modal album-modal ach-modal">
 <div class="section-head"><h2>★ LOGROS</h2><button class="smallbtn" data-action="meta-close">✕ CERRAR</button></div>
 <div class="album-progress"><b>${got} / ${total} logros</b><div class="meta-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${got}"><span style="width:${Math.round(got/total*100)}%"></span></div></div>
 <p class="tiny album-hint">Los logros se guardan aparte de la partida: no se pierden al empezar una nueva. Los de conteo usan los datos de la partida en curso.</p>
 <div class="ach-grid">${cards}</div></div></div>`;
}
function audioModalHtml(){
 const a=audioPrefs();
 const row=(id,label,v,on,act)=>`<div class="vol-row"><div class="vol-head"><label for="vol-${id}">${label}</label>${btn(on?'ACTIVADO':'DESACTIVADO',act,on?'green':'cream','aria-pressed="'+(on?'true':'false')+'"')}</div><div class="vol-ctl"><input id="vol-${id}" class="vol-range" type="range" min="0" max="100" step="5" value="${v}" data-volume="${id}" aria-valuetext="${v} %"><output id="vol-${id}-out" for="vol-${id}">${v} %</output></div></div>`;
 const anyOn=Boolean(ui.soundEnabled||ui.musicEnabled);
 return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Audio"><div class="modal audio-modal"><div class="section-head"><h2>♬ AUDIO</h2><button class="smallbtn" data-action="meta-close">✕</button></div>${row('music','♬ Música',a.music,Boolean(ui.musicEnabled),'toggle-music')}${row('sfx','♫ Efectos de sonido',a.sfx,Boolean(ui.soundEnabled),'toggle-sound')}<div class="btn-row">${btn(anyOn?'SILENCIAR TODO':'ACTIVAR TODO','audio-all',anyOn?'dark':'green')}</div><p class="tiny">Cada uno se activa o se desactiva por separado y tiene su propio volumen. Se recuerda entre partidas.</p></div></div>`;
}
function metaModalHtml(){
 if(ui.modal==='notice')return noticeModalHtml(true);
 if(ui.modal==='about')return noticeModalHtml(false);
 if(ui.modal==='audio')return audioModalHtml();
 if(ui.modal==='album-card')return albumCardHtml();
 if(ui.modal==='achievements')return achievementsModalHtml();
 return albumModalHtml();
}
const META_MODALS=['album','album-card','achievements','audio','notice','about'];
function metaMenuModal(){return META_MODALS.includes(ui.modal)?metaModalHtml():''}

function menuHtml(){clearModalRendering();if(TACA_PREVIEW){
 app.innerHTML='<main class="shell"><section class="menu-options"><h1>¡Campeones de taca-taca!</h1><div class="btn-row"><a class="btn cream" href="./?escenas=carlitos">Volver a probar las escenas</a><a class="btn green" href="./">Jugar la versión completa</a></div></section></main>';return;
 }if(!ui.modal&&!meta().noticeSeen)ui.modal='notice';let saved=load();app.innerHTML=`<main class="shell">${stage('menu','EDICIÓN JUGABLE · VERSIÓN 1.9.222','Su receta, por favor · una decisión, una consecuencia')}<section class="menu-options textured-menu"><div class="menu-audio" role="group" aria-label="Sonido y música"><button class="smallbtn audio-toggle" data-action="audio" aria-haspopup="dialog" title="Audio: activar, desactivar y regular el volumen">${ui.soundEnabled||ui.musicEnabled?'♫ AUDIO':'♪ AUDIO: NO'}</button></div><h1>UNA RECETA.<br>UNA DECISIÓN.<br>UNA CONSECUENCIA.</h1><p>Eres el químico farmacéutico de una farmacia de barrio. Revisa documentos, recibe pedidos, controla medicamentos y cuida de tu familia. Las decisiones no siempre son fáciles.</p><div class="btn-row">${btn('▶ NUEVA PARTIDA','new','green')}${saved?btn('▣ CONTINUAR PARTIDA','continue','cream'):''}${btn('▦ ÁLBUM ('+albumCount()+'/'+ALBUM.length+')','album','dark')}${btn('★ LOGROS ('+achCount()+'/'+ACHIEVEMENTS.length+')','achievements','dark')}${btn('ⓘ AVISO Y CRÉDITOS','about','dark')}</div><div class="difficulty"><b>Esta versión ya permite:</b><p class="small">Pacientes sin repetición durante la campaña · firmas caligráficas · regalos animados · documentos con texturas · documentos arrastrables · atención y validación de recetas · comparación ampliada · recepción física de pedidos · reportes · libros correlativos · fiscalizaciones y rectificaciones · remuneración · familia y Charlitos · eventos clandestinos.</p><p class="tiny muted">Contiene una campaña de demostración con jornadas repetibles. El arte es un prototipo derivado de los bocetos aprobados; las reglas de juego no sustituyen procedimientos sanitarios reales.</p></div></section></main>${metaMenuModal()}`}
function briefingHtml(){return `${stage('pharmacy',`MEMORÁNDUM · DÍA ${z(game.day)}`,'Inicio del turno farmacéutico')}<section class="content"><div class="content-grid"><div class="paper"><h2>CIRCULAR INTERNA</h2><p><b>Fecha:</b> ${dateOf(game.day)}</p><p><b>Jornada:</b> ${z(game.day)} / Simulación</p><hr><p>${game.day===1?'Revise identidad, tipo de receta y condiciones de dispensación. Un documento vencido debe devolverse sin denuncia automática.':game.day===2?'Desde hoy puede recibir una fiscalización. Mantenga al día el Libro y valide el código de barras de cada receta electrónica antes de dispensar.':'Las alertas de talonarios robados y las discrepancias de inventario pueden relacionarse con casos anteriores. Revisa el teléfono ☎ en la barra superior.'}</p>${game.day>=3?'<p class="pill bad">ALERTA: FOLIOS 003450–003499</p>':''}${game.day===PHONE_BROKEN_DAY+1?'<p class="pill bad">TELÉFONO NUEVO DISPONIBLE</p><p>Compraron un teléfono nuevo para la farmacia: ya puedes volver a llamar a los médicos.</p>':''}${game.dayEvent&&DAY_EVENTS[game.dayEvent]?`<p class="pill bad">${escapeText(DAY_EVENTS[game.dayEvent].title)}</p><p>${escapeText(DAY_EVENTS[game.dayEvent].memo)}</p>${EVENT_IMAGES.includes(game.dayEvent)?`<img class="event-img" src="assets/eventos/${game.dayEvent}.webp" alt="" onerror="this.remove()">`:''}`:''}<p class="mini">Catálogo ampliado por principio activo y concentración. Recetas simples sin libro especial de control. Todos los pacientes son ficticios.</p></div><div class="dark-card"><h2>ESTADO DE LA FARMACIA</h2><div class="money-line"><span>Pacientes programados</span><strong>${game.patients.length}</strong></div><div class="money-line"><span>Pedidos por recibir</span><strong>1</strong></div><div class="money-line"><span>Asientos pendientes</span><strong>${game.dispatches.filter(x=>!x.posted).length+game.receipts.filter(x=>!x.posted).length}</strong></div><div class="money-line"><span>${game.debt>0?'Saldo familiar (con línea de crédito)':'Dinero familiar'}</span><strong>${pesos(game.debt>0?game.cash-game.debt:game.cash)}</strong></div><div class="notice ${game.day>=3?'warn':''}">El hijo del protagonista se llama <b>Charlitos</b> y padece el síndrome ficticio de Ibanei.</div></div></div></section>${actionbar([['▶ COMENZAR ATENCIÓN','go-counter','green'],['▤ CONSULTAR LIBRO','book','cream'],['? VER MANUAL','manual','dark']])}`}
function declaresTechnologistTitle(p){
 return p.kind==='tmFraud'&&p.claimedTitle==='Tecnólogo Médico';
}
function prescriberNameOnPrescription(p){
 if(!p.claimedTitle)return p.prescriber;
 // El título profesional va en el nombre del prescriptor: «Podóloga Camila Navarro», «Tecnólogo Médico Mauricio Fuentes».
 const bare=p.prescriber.replace(/^(?:TM|Pod)\.\s*/,'');
 const pref={'Médico Cirujano':'Dr.','Médica Cirujana':'Dra.'}[p.claimedTitle]||p.claimedTitle;
 return pref+' '+bare;
}
// Recetas con plantilla ilustrada: la imagen es el fondo y los datos se escriben sobre sus espacios en blanco (coordenadas en píxeles de la imagen).
// 1.9.222 · Domicilios estables por persona; el del paciente nunca coincide con el del consultorio.
function rxHash(str){let h=2166136261;for(const c of String(str)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h}
const RX_HOME_STREETS=['Los Aromos','Pasaje Las Lilas','Calle Los Nogales','Av. Santa Rosa','Los Copihues','Pasaje El Roble','Av. La Florida','Calle Maipú','Los Alerces','Av. Vicuña Mackenna','Pasaje Los Olmos','Calle San Martín','Av. Gran Avenida','Los Peumos','Pasaje Las Violetas','Calle O\'Higgins','Av. Pedro Aguirre Cerda','Los Boldos','Pasaje Arrayán','Calle Esmeralda'];
const RX_HOME_COMUNAS=['Santiago','Ñuñoa','La Florida','Maipú','Puente Alto','San Miguel','Quilicura','Peñalolén','La Cisterna','Independencia'];
const RX_OFFICE_STREETS=['Av. Providencia','Av. Apoquindo','Av. Libertador Bernardo O\'Higgins','Av. Vitacura','Calle Huérfanos','Av. Irarrázaval','Calle Merced','Av. Las Condes','Calle Agustinas','Av. Francisco Bilbao'];
function rxPatientAddress(p){
 if(!p.homeAddress){const h=rxHash('home|'+(p.rut||p.documentNumber||p.name||p.folio||''));
  p.homeAddress=`${RX_HOME_STREETS[h%RX_HOME_STREETS.length]} ${100+((h>>>5)%1900)}`;p.homeComuna=RX_HOME_COMUNAS[(h>>>11)%RX_HOME_COMUNAS.length]}
 return p.homeAddress}
function rxOfficeAddress(p){
 if(!p.officeAddress){const h=rxHash('office|'+(p.prescriberRut||p.clinic||p.prescriber||p.folio||''));
  p.officeAddress=`${RX_OFFICE_STREETS[h%RX_OFFICE_STREETS.length]} ${200+((h>>>5)%2800)}, of. ${1+((h>>>13)%9)}0${(h>>>17)%9}`}
 return p.officeAddress}
const RX_TEMPLATES={
 electronica:{img:'assets/rx/rx_electronica_v2.webp',w:1102,h:1427,ink:'#0b3b3d'},
 chequeElectronica:{img:'assets/rx/rx_cheque_electronica.webp',w:1102,h:1427,ink:'#0b2a6b'},
 cheque:{img:'assets/rx/rx_cheque_v2.webp',w:1024,h:1536,ink:'#5b2a22'}
};
function rxTplField(t,x,y,w,text,{px=24,cls='',align='left',bold=true}={}){
 const str=String(text??'');if(!str)return '';
 const fit=Math.min(px,w/(Math.max(str.length,1)*0.6));
 return `<span class="tf ${cls}" style="left:${(x/t.w*100).toFixed(2)}%;top:${(y/t.h*100).toFixed(2)}%;width:${(w/t.w*100).toFixed(2)}%;font-size:${(fit/t.w*100).toFixed(3)}cqw;text-align:${align};${bold?'':'font-weight:500'}">${escapeText(str)}</span>`;
}
function rxTplBox(t,x,y,w,h,inner,cls=''){return `<div class="tf-box ${cls}" style="left:${(x/t.w*100).toFixed(2)}%;top:${(y/t.h*100).toFixed(2)}%;width:${(w/t.w*100).toFixed(2)}%;height:${(h/t.h*100).toFixed(2)}%">${inner}</div>`}
function rxPatientAge(p){const b=parseCalendarDate(p.birthDate),t=parseCalendarDate(dateOf(game.day));if(!b||!t)return '';let a=t.getUTCFullYear()-b.getUTCFullYear();if(t.getUTCMonth()<b.getUTCMonth()||(t.getUTCMonth()===b.getUTCMonth()&&t.getUTCDate()<b.getUTCDate()))a--;return String(a)}
function rxSisNumber(p){const d=String(p.prescriberRut||'').replace(/\D/g,'');return d.length>=6?'SIS-'+d.slice(0,6):'Pendiente'}
function rxTemplateHtml(p){
 const drug=DRUGS[p.drug],isCheque=p.rxType==='CHEQUE';
 const key=isCheque?'cheque':drug?.kind==='CHEQUE'?'chequeElectronica':'electronica';
 const t=RX_TEMPLATES[key];
 const title=isCheque?'Arrastra la receta cheque; doble clic para inspección':'Arrastra la receta electrónica; doble clic para inspeccionar';
 const labelTxt=isCheque?'RECETA CHEQUE':key==='chequeElectronica'?'RECETA CHEQUE ELECTRÓNICA':'RECETA ELECTRÓNICA';
 const sign=prescriptionSignatureArtwork(p);
 const prof=p.claimedTitle||'Médico cirujano';
 const clinic=p.clinic||'Centro Médico Los Alerces';
 const male=p.face==='male';
 let f='';
 if(isCheque){
  f+=rxTplField(t,700,38,240,'N.º '+p.folio,{px:22,align:'right'});
  f+=rxTplField(t,240,134,690,rxPatientName(p),{px:28});
  f+=rxTplField(t,246,214,684,rxPatientAddress(p),{px:26});
  f+=rxTplField(t,122,322,350,p.homeComuna||'Santiago',{px:26});
  f+=rxTplField(t,522,331,408,prescriptionPatientId(p),{px:30,cls:'rx-rut',align:'center'});
  f+=rxTplField(t,380,397,550,p.birthDate||'',{px:26});
  f+=rxTplField(t,223,478,28,male?'X':'',{px:30,align:'center'})+rxTplField(t,223,516,28,male?'':'X',{px:30,align:'center'});
  f+=rxTplField(t,130,616,800,rxRegistryShown(p),{px:34,cls:'rx-reg'});
  f+=rxTplField(t,120,730,800,drugName(p.drug),{px:36,cls:'rx-drugname'});
  f+=rxTplField(t,120,786,800,`${drug.pack}`,{px:24,bold:false});
  f+=rxTplField(t,120,822,800,`Cantidad solicitada: ${p.qty} ${p.qty===1?'caja':'cajas'}`,{px:24});
  f+=rxTplField(t,246,1000,690,prescriberNameOnPrescription(p),{px:26});
  f+=rxTplField(t,270,1082,666,rxOfficeAddress(p),{px:26});
  f+=rxTplField(t,250,1165,686,clinic,{px:26});
  f+=rxTplField(t,122,1288,350,'Santiago',{px:26});
  f+=rxTplField(t,522,1294,408,p.prescriberRut||'Pendiente',{px:28,align:'center'});
  f+=rxTplBox(t,150,1352,320,66,sign,'tf-sign');
  f+=rxTplField(t,568,1385,350,p.rxDate,{px:28,align:'center'});
 }else{
  f+=rxTplField(t,324,126,358,prescriberNameOnPrescription(p),{px:26});
  f+=rxTplField(t,296,160,386,prof,{px:26});
  f+=rxTplField(t,224,193,170,p.prescriberRut||'Pendiente',{px:24});
  f+=rxTplField(t,580,193,104,rxSisNumber(p),{px:20});
  f+=rxTplField(t,290,227,392,clinic,{px:24});
  f+=rxTplField(t,372,260,224,p.rxDate,{px:26});
  f+=rxTplField(t,722,226,314,'FOLIO '+p.folio,{px:22,align:'center'});
  f+=rxTplField(t,202,466,282,rxPatientName(p),{px:26});
  const rutTxt=String(prescriptionPatientId(p)),rutM=/^(.*?)\s*\(EXTRANJERO\)$/.exec(rutTxt);
  f+=rxTplField(t,590,466,126,rutM?rutM[1]:rutTxt,{px:23,cls:'rx-rut'});
  if(rutM)f+=rxTplField(t,590,497,140,'(EXTRANJERO)',{px:15,cls:'rx-rut-tag'});
  f+=rxTplField(t,820,466,50,rxPatientAge(p),{px:26,align:'center'});
  f+=rxTplField(t,978,466,52,male?'M':'F',{px:26,align:'center'});
  f+=rxTplField(t,210,516,818,rxPatientAddress(p)+', '+p.homeComuna,{px:26});
  f+=rxTplField(t,96,712,930,drugName(p.drug),{px:40,cls:'rx-drugname'});
  f+=rxTplField(t,96,754,930,`${drug.pack} · ${p.qty} ${p.qty===1?'caja':'cajas'}`,{px:24,bold:false});
  if(key==='chequeElectronica')f+=rxTplField(t,330,787,690,rxRegistryShown(p),{px:32,cls:'rx-reg'});
  f+=rxTplField(t,96,950,930,'Posología: según indicación del prescriptor.',{px:24,bold:false});
  f+=rxTplBox(t,380,1184,628,62,sign,'tf-sign');
 }
 return `<div class="paper doc draggable rx-tpl rx-tpl-${key} ${documentWearClass(p,'rx')}" data-drag="rx" title="${title}" aria-label="${labelTxt}" style="--tpl-img:url('${assetUrl(t.img)}');--tpl-ink:${t.ink};aspect-ratio:${t.w}/${t.h}">${f}</div>`;
}
// 1.9.222 · Recetas simples/retenidas/controladas: 20 diseños, todos con la misma probabilidad.
// [x,y,w,h de la insignia FOLIO, y de cada fila de datos] medidos por diseño
const RX_SIMPLE_LAYOUT=[[816,92,187,93,276,344,411,477,543],[820,93,181,91,276,345,412,478,544],[818,93,186,91,276,344,411,478,543],[819,92,187,94,276,344,411,477,544],[818,93,186,90,275,344,411,477,543],[812,90,201,96,276,345,411,477,544],[816,110,181,91,287,347,407,468,528],[819,92,186,92,275,341,406,470,533],[818,89,184,96,277,344,411,477,543],[818,93,185,91,275,344,411,477,544],[818,92,185,92,274,343,411,478,544],[817,92,189,94,276,345,412,478,544],[810,109,182,87,276,342,407,471,536],[819,92,185,93,276,345,412,477,543],[819,91,186,95,275,344,411,477,543],[817,125,182,89,296,360,422,483,546],[820,92,186,93,276,345,412,478,544],[818,92,186,93,276,344,411,477,544],[817,92,189,93,275,344,411,477,543],[816,87,190,102,276,345,411,477,543]];
const RX_SIMPLE_COUNT=20,RX_SIMPLE_W=1060,RX_SIMPLE_H=1484,RX_SIMPLE_INK='#14203f';
function rxSimpleDesign(p){
 if(!Number.isInteger(p.rxDesign)||p.rxDesign<1||p.rxDesign>RX_SIMPLE_COUNT)p.rxDesign=1+Math.floor(Math.random()*RX_SIMPLE_COUNT);
 return p.rxDesign;
}
function rxSimpleHtml(p){
 const n=rxSimpleDesign(p),drug=DRUGS[p.drug];
 const t={img:`assets/rx/rx_simple_${String(n).padStart(2,'0')}.webp`,w:RX_SIMPLE_W,h:RX_SIMPLE_H,ink:RX_SIMPLE_INK};
 const sign=prescriptionSignatureArtwork(p);
 const rutTxt=String(prescriptionPatientId(p)),rutM=/^(.*?)\s*\(EXTRANJERO\)$/.exec(rutTxt);
 let f='';
 const L=RX_SIMPLE_LAYOUT[n-1],[bx,by,bw,bh]=L,R=L.slice(4);
 f+=rxTplField(t,bx+8,by+Math.round(bh*.5),bw-16,'N.º '+p.folio,{px:23,align:'center',cls:'rx-folio'});
 f+=rxTplField(t,420,R[0]-14,580,rxPatientName(p),{px:30});
 f+=rxTplField(t,420,R[1]-14,rutM?330:580,rutM?rutM[1]:rutTxt,{px:30,cls:'rx-rut'});
 if(rutM)f+=rxTplField(t,760,R[1]-9,240,'(EXTRANJERO)',{px:20,cls:'rx-rut-tag'});
 f+=rxTplField(t,420,R[2]-14,580,p.rxDate,{px:30});
 f+=rxTplField(t,420,R[3]-14,580,prescriberNameOnPrescription(p),{px:30});
 f+=rxTplField(t,420,R[4]-14,580,p.prescriberRut||'Pendiente',{px:30});
 f+=rxTplField(t,92,756,876,drugName(p.drug),{px:42,cls:'rx-drugname'});
 f+=rxTplField(t,92,814,876,drug.pack,{px:28,bold:false});
 f+=rxTplField(t,92,852,876,`Cantidad recetada: ${p.qty} ${p.qty===1?'caja':'cajas'}`,{px:28});
 if(rxRegistryShown(p))f+=rxTplField(t,92,892,876,drugRegLine(p),{px:28,cls:'rx-reg'});
 f+=rxTplField(t,92,938,876,'Posología: según indicación del prescriptor.',{px:26,bold:false});
 if(p.claimedTitle)f+=rxTplField(t,92,982,876,'Título: '+p.claimedTitle,{px:26,cls:'rx-title-claim'});
 if(p.clinic)f+=rxTplField(t,92,1022,876,'Emitida en: '+p.clinic,{px:24,bold:false});
 f+=rxTplBox(t,290,1160,480,100,sign,'tf-sign');
 return `<div class="paper doc draggable rx-tpl rx-tpl-simple ${documentWearClass(p,'rx')}" data-drag="rx" title="Arrastra el documento; doble clic para inspeccionar" aria-label="RECETA MÉDICA" style="--tpl-img:url('${assetUrl(t.img)}');--tpl-ink:${t.ink};aspect-ratio:${t.w}/${t.h}">${f}</div>`;
}
function prescriptionHtml(p,compact=false){
  if(isPaperEvent(p))return `<div class="paper foreign-note draggable ${documentWearClass(p,'paper')}" data-drag="rx"><div class="paper-fold"></div><h3>${p.kind==='chinese'?'陌生的纸条 · PAPEL DESCONOCIDO':p.kind==='tarotera'?'CARTA DE TAROT':'TARJETA INESPERADA'}</h3><div class="foreign-symbols">${p.kind==='chinese'?'有时候，只有翻译才能理解一些事情。':p.kind==='tarotera'?'THE BRAIN · OBSEQUIO':'CLUB NOCTURNO · ENTRADA LIBRE'}</div><p>NO ES UNA RECETA</p><p class="mini">No hay medicamento, indicación ni profesional prescriptor.</p></div>`;
  const cls=p.rxType==='CHEQUE'?'bad':p.rxType==='ELECTRÓNICA'?'warn':'';
  if(p.rxType==='CHEQUE'||p.rxType==='ELECTRÓNICA')return rxTemplateHtml(p);
  if(p.rxType==='CHEQUE'){
    const d=DRUGS[p.drug];
    return `<div class="paper doc draggable rx-cheque ${documentWearClass(p,'rx')}" data-drag="rx" title="Arrastra la receta cheque; doble clic para inspección"><div class="paper-fold"></div>
      <div class="cheque-top"><div class="cheque-title">RECETA CHEQUE</div><span class="cheque-folio">N.º ${escapeText(p.folio)}</span></div>
      
      <div class="cheque-grid">
        <div class="cheque-sect"><div class="cheque-sect-title">DATOS DEL PACIENTE</div><div><b>Nombre</b> ${escapeText(rxPatientName(p))}</div><div><b>RUT</b> <span class="rx-rut">${prescriptionPatientId(p)}</span></div><div><b>Dirección</b> Av. del Parque 123</div></div>
        <div class="cheque-sect"><div class="cheque-sect-title">PRESCRIPTOR</div><div><b>Profesional</b> ${escapeText(prescriberNameOnPrescription(p))}</div><div><b>RUT prescriptor</b> ${escapeText(p.prescriberRut||'Pendiente')}</div><div><b>Fecha emisión</b> ${escapeText(p.rxDate)}</div><div><b>Consulta</b> ${escapeText(p.clinic||'Centro Médico Los Alerces')}</div><div><b>Título declarado</b> ${escapeText(p.claimedTitle||doctorInfo(p.prescriber).title)}</div></div>
      </div>
      <div class="cheque-sect cheque-rx"><div class="cheque-sect-title">PRESCRIPCIÓN</div><div class="rx-drug">${escapeText(drugName(p.drug))}</div><div class="center">Forma: ${escapeText(d.form)} · ${escapeText(d.pack)}</div><div class="center"><b>${escapeText(drugRegLine(p))}</b></div><div class="center"><b>Cantidad solicitada:</b> ${p.qty} ${p.qty===1?'caja':'cajas'}</div></div>
      <div class="cheque-foot"><span>Firma del prescriptor:<br><strong class="ink-sign">${prescriptionSignatureArtwork(p)}</strong></span><span class="cheque-stamp">FECHA ${escapeText(p.rxDate)}</span></div>
    </div>`;
  }
  return rxSimpleHtml(p);
}
// Rúbricas humanas de los titulares: trazos SVG con iniciales gestuales y floreos variables.
// Son distintas para cada cédula y se conservan con el identificador del documento.
function identitySignatureSvg(p){
 let seed=(Number(p.portraitSeed)||345727)>>>0;
 for(const c of String(p.documentNumber||p.rut||''))seed=(Math.imul(seed^c.charCodeAt(0),16777619))>>>0;
 const next=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
 const first=(p.firstNames||p.name.split(/\s+/)[0]||'A');
 const last=(p.surnames||p.name.trim().split(/\s+/).pop()||'R');
 // Usar monograma abreviado más rúbrica variable, no escribir todo el nombre en cursiva.
 const initials=`${first.slice(0,1).toUpperCase()}. ${last.slice(0,2)}`;
 const angle=(next()-.5)*9;
 const x=3+next()*8,base=27+next()*3,wide=60+next()*43;
 const sweep=`M ${x.toFixed(1)} ${(base+8).toFixed(1)} C ${(x+wide*.18).toFixed(1)} ${(base+next()*2).toFixed(1)} ${(x+wide*.68).toFixed(1)} ${(base+7+next()*4).toFixed(1)} ${(x+wide).toFixed(1)} ${(base+4).toFixed(1)}`;
 const curl=next()>.33?`<path d="M ${(x+wide-9).toFixed(1)} ${(base+4).toFixed(1)} Q ${(x+wide+14).toFixed(1)} ${(base-14).toFixed(1)} ${(x+wide+3).toFixed(1)} ${(base+1).toFixed(1)}" stroke-width="1.05"/>`:'';
 const slash=next()>.45?`<path d="M ${(x+21).toFixed(1)} ${(base-23).toFixed(1)} L ${(x+29).toFixed(1)} ${(base+10).toFixed(1)}" stroke-width="1.15"/>`:'';
 return `<svg class="id-autograph" viewBox="0 0 164 49" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Firma manuscrita del titular"><g transform="rotate(${angle.toFixed(1)} 65 26)" fill="none" stroke="#304a76" stroke-linecap="round" stroke-linejoin="round"><text x="${x.toFixed(1)}" y="${base.toFixed(1)}" font-family="Z003, 'Brush Script MT', cursive" font-style="italic" font-size="30" fill="#304a76" stroke="none">${escapeText(initials)}</text><path d="${sweep}" stroke-width="1.15"/>${curl}${slash}</g></svg>`;
}
function rufusCardHtml(draggable=false){
 return `<img class="rufus-id-sprite ${draggable?'draggable':''}" ${draggable?'data-drag="id"':''}
  src="${assetUrl('assets/patients/rufus-card.webp')}"
  alt="Very Real ID. Name: Rufus. Age: 21. Address: 100 Cool Street. Dibujo de un gato."
  draggable="false">`;
}

// Plantillas de carnet (1.9.88). Rectángulos en % de la imagen: [x,y,ancho,alto]. 
const ID_TEMPLATES={"ES":{"src":"assets/idcards/es.webp","w":1585,"h":992,"r":{"photo":[4.04,25.91,27.76,56.85],"surname":[34.2,26.66,61.01,4.58],"names":[34.26,36.94,60.95,4.69],"sex":[34.13,48.03,10.28,4.58],"nat":[47.7,48.03,19.94,4.58],"birth":[71.29,48.03,24.04,4.58],"doc":[34.07,58.21,26.56,3.98],"issued":[34.13,67.49,26.5,4.08],"expires":[64.54,67.49,30.66,4.08],"sign":[33.94,76.51,61.45,8.67]}},"NO":{"src":"assets/idcards/no.webp","w":1570,"h":1001,"r":{"photo":[4.2,18.88,27.77,53.05],"names":[52.48,17.98,42.99,4.2],"surname":[52.42,25.07,43.06,4.3],"doc":[61.53,32.37,33.95,4.0],"sex":[46.05,40.16,8.98,4.2],"nat":[78.34,40.36,17.13,4.2],"birth":[59.75,47.75,35.73,3.7],"issued":[59.81,54.65,35.67,3.4],"expires":[59.75,61.14,35.73,3.7],"sign":[49.62,73.73,45.86,10.79]}},"HT":{"src":"assets/idcards/ht.webp","w":1480,"h":948,"r":{"photo":[4.53,24.79,29.39,56.33],"surname":[36.82,23.42,60.14,4.75],"names":[36.82,32.7,60.14,4.75],"doc":[36.82,42.19,33.65,4.75],"sex":[72.91,42.19,24.05,4.75],"birth":[36.69,51.79,26.76,4.54],"nat":[66.15,51.79,30.81,4.64],"place":[36.82,60.97,60.14,4.64],"issued":[36.69,70.36,27.03,4.75],"expires":[66.15,70.36,30.81,4.75],"sign":[36.82,80.38,60.0,9.7]}},"VE":{"src":"assets/idcards/ve.webp","w":1494,"h":953,"r":{"photo":[65.06,26.76,30.79,58.66],"surname":[4.15,27.28,58.37,5.67],"names":[4.15,38.41,58.37,5.67],"doc":[4.15,49.32,33.07,4.93],"sex":[38.82,49.32,23.76,4.93],"birth":[4.15,59.29,25.1,5.14],"civil":[32.2,59.29,28.38,5.14],"nat":[4.15,69.46,21.82,5.77],"issued":[28.25,69.46,16.53,5.77],"expires":[46.72,69.46,16.2,5.77],"sign":[4.15,80.8,58.23,8.18]}},"IT":{"src":"assets/idcards/it.webp","w":1545,"h":962,"r":{"photo":[3.3,20.37,25.05,57.8],"surname":[31.59,22.56,49.97,4.37],"names":[31.59,31.6,49.97,4.26],"doc":[31.59,40.44,49.97,4.37],"place":[31.59,49.69,32.3,4.37],"birth":[66.6,49.69,22.27,4.37],"sex":[31.59,58.94,18.45,4.37],"nat":[54.69,58.94,34.17,4.37],"issued":[31.59,68.19,24.47,4.37],"expires":[60.71,68.19,28.16,4.37],"sign":[31.59,78.07,54.69,8.52]}},"AR":{"src":"assets/idcards/ar.webp","w":1517,"h":955,"r":{"photo":[4.35,19.37,28.02,52.67],"surname":[34.67,21.99,60.65,5.24],"names":[34.67,33.09,60.65,5.24],"sex":[34.67,44.29,14.37,5.45],"nat":[51.62,44.29,43.7,5.45],"birth":[34.67,55.39,34.08,5.24],"issued":[34.67,66.28,32.43,5.34],"expires":[34.54,77.28,32.76,5.24],"doc":[3.56,78.32,28.81,7.96],"sign":[70.6,66.81,25.84,18.64]}},"DE":{"src":"assets/idcards/de.webp","w":1545,"h":944,"r":{"photo":[3.37,21.61,30.42,64.62],"surname":[35.73,22.56,60.52,4.98],"names":[35.73,32.2,60.52,4.98],"doc":[35.73,41.95,34.76,4.87],"birth":[35.73,51.48,25.7,4.87],"place":[63.56,51.48,33.14,4.87],"nat":[35.73,61.12,36.63,4.98],"sex":[74.95,61.12,21.81,4.98],"issued":[35.73,70.76,28.09,4.98],"expires":[66.93,70.76,29.84,4.98],"sign":[35.73,80.83,61.04,9.96]}},"PE":{"src":"assets/idcards/pe.webp","w":1517,"h":891,"r":{"photo":[2.97,24.35,25.71,57.46],"surname":[30.52,27.5,58.47,5.27],"names":[30.52,38.38,58.47,5.27],"doc":[30.52,49.61,27.03,5.27],"birth":[60.25,49.61,26.83,5.27],"nat":[30.52,60.61,19.25,5.39],"sex":[52.08,60.61,11.14,5.39],"civil":[65.39,60.61,19.05,5.39],"issued":[30.52,72.05,23.8,5.39],"expires":[56.36,72.05,24.92,5.39],"sign":[29.93,80.47,47.26,10.33]}},"BR":{"src":"assets/idcards/br.webp","w":1568,"h":1003,"r":{"photo":[3.7,25.42,22.9,51.15],"names":[28.7,23.73,67.41,5.18],"surname":[28.7,33.7,67.41,5.18],"doc":[28.7,43.57,40.69,4.79],"sex":[71.81,43.57,24.3,4.79],"nat":[28.7,53.14,67.41,4.39],"birth":[28.7,62.01,30.8,4.59],"issued":[62.18,62.01,33.93,4.59],"expires":[28.7,71.39,67.41,4.99],"sign":[12.12,85.54,75.89,6.68]}},"US":{"src":"assets/idcards/us.webp","w":1579,"h":996,"r":{"photo":[5.07,22.89,25.14,54.72],"names":[33.57,26.31,61.3,4.12],"surname":[33.57,35.64,61.3,4.32],"doc":[33.57,45.38,61.3,4.02],"sex":[33.57,54.52,18.56,4.22],"nat":[55.48,54.52,39.39,4.22],"birth":[33.57,63.86,61.3,4.02],"issued":[33.57,73.19,27.99,4.12],"expires":[64.85,73.19,30.02,4.12],"sign":[23.12,82.53,67.32,6.63]}},"CO":{"src":"assets/idcards/co.webp","w":1586,"h":992,"r":{"photo":[4.92,16.43,27.74,56.65],"names":[34.74,19.25,49.31,4.23],"surname":[34.74,28.73,49.31,4.33],"doc":[34.74,38.71,35.37,4.33],"sex":[73.27,38.71,15.13,4.33],"nat":[34.74,47.68,38.59,3.83],"birth":[34.74,56.15,38.59,3.93],"issued":[34.74,64.82,38.59,4.03],"expires":[34.74,73.59,38.59,3.83],"sign":[5.3,80.95,76.67,6.05]}},"EC":{"src":"assets/idcards/ec.webp","w":1598,"h":984,"r":{"photo":[4.26,18.8,24.66,47.56],"names":[31.1,20.63,45.87,4.88],"surname":[31.1,30.49,45.87,4.88],"doc":[31.1,40.55,43.37,4.78],"sex":[31.1,50.51,25.72,4.67],"nat":[60.39,50.51,29.1,4.67],"birth":[31.1,59.96,25.72,4.57],"issued":[60.39,59.96,29.1,4.57],"expires":[31.1,69.11,51.63,4.78],"sign":[27.53,81.3,45.06,6.71]}},"CL":{"src":"assets/idcards/cl.webp","w":1482,"h":898,"r":{"photo":[3.71,18.26,24.29,53.67],"surname":[30.77,21.05,52.29,5.79],"names":[30.77,32.74,52.16,5.79],"nat":[30.5,44.43,27.94,5.23],"sex":[60.8,44.43,23.75,5.23],"birth":[30.5,55.23,25.91,5.46],"doc":[59.11,55.23,26.45,5.46],"issued":[30.5,66.15,25.91,5.46],"expires":[59.11,66.15,26.45,5.46],"run":[3.58,78.95,24.97,8.69],"sign":[31.92,77.62,40.42,12.81]}},"BO":{"src":"assets/idcards/bo.webp","w":1551,"h":915,"r":{"photo":[3.42,19.45,26.31,56.83],"surname":[31.91,21.42,56.87,5.46],"names":[31.91,32.9,56.87,5.46],"doc":[31.91,43.93,39.91,5.36],"birth":[31.91,55.08,30.37,5.57],"nat":[64.35,55.08,32.43,5.57],"sex":[31.91,66.34,14.31,5.68],"issued":[48.23,66.34,23.4,5.68],"expires":[73.05,66.34,23.73,5.68],"sign":[45.2,75.74,50.16,13.99]}},"CN":{"src":"assets/idcards/cn.webp","w":1492,"h":976,"r":{"photo":[70.58,22.44,26.01,43.03],"surname":[3.69,26.02,63.94,5.12],"names":[3.69,36.27,63.94,5.12],"sex":[3.69,46.52,19.57,4.51],"nat":[26.94,46.52,40.68,4.51],"birth":[3.69,56.15,24.66,4.51],"place":[31.23,56.15,36.39,4.51],"doc":[3.69,65.98,63.94,4.41],"issued":[3.69,75.41,26.74,4.61],"expires":[34.12,75.41,33.51,4.61],"sign":[3.69,85.04,64.08,6.97]}}};
const ID_BIRTHPLACES={CN:['上海市','北京市','广州市','成都市','武汉市','杭州市'],HT:['PORT-AU-PRINCE','CAP-HAÏTIEN','GONAÏVES','JACMEL','LES CAYES'],IT:['ROMA','MILANO','NAPOLI','TORINO','FIRENZE','BOLOGNA'],DE:['BERLIN','HAMBURG','MÜNCHEN','KÖLN','FRANKFURT','LEIPZIG']};
function idCivilStatus(p,dates){
 const seed=(Number(p.portraitSeed)||0)>>>0,fem=p.idSex==='F';
 const y=Number(String(dates.birth||'').slice(-4))||1990,age=2026-y;
 const opts=age<25?['SOLTER']:age>=70?['SOLTER','CASAD','VIUD']:['SOLTER','CASAD','SOLTER'];
 return opts[seed%opts.length]+(fem?'A':'O');
}
// Porcentaje de alto transparente bajo el busto (id_gaps.py lo regenera)
const ID_PHOTO_GAPS={};
function idPhotoFit(html){
 const m=/src="[^"]*?([^\/"]+?)\.(?:webp|png)"/.exec(html);
 const key=m?m[1]:'';
 const gap=Number(ID_PHOTO_GAPS[key])||0;
 const css=`width:100%!important;height:100%!important;object-fit:cover!important;object-position:center center!important;-webkit-mask-size:cover!important;mask-size:cover!important;-webkit-mask-position:center center!important;mask-position:center center!important;transform:translateY(${gap}%)!important;`;
 return html.replace(/^<img /,`<img style="${css}" `);
}
function idTemplateHtml(p,code,v){
 const t=ID_TEMPLATES[code];
 const f=(key,text,{shrink=true,center=false}={})=>{
  const r=t.r[key];if(!r)return '';
  const boxW=r[2]/100*t.w,boxH=r[3]/100*t.h,txt=String(text??'—');
  let fs=boxH*0.62;
  if(shrink)fs=Math.min(fs,boxW*0.86/Math.max(1,txt.length*0.6));
  return `<span class="idt-f${center?' c':''}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%;font-size:${(fs/t.w*100).toFixed(3)}cqw">${escapeText(txt)}</span>`;
 };
 const ph=t.r.photo,sg=t.r.sign;
 // Foto del carnet: siempre cubre el recuadro y el busto toca el borde inferior (sin franjas flotantes).
 const photo=idPhotoFit(subjectPortrait(p,'id'));
 return `<div class="idtpl id-country-${code.toLowerCase()} draggable ${documentWearClass(p,'id')}" data-drag="id" title="Arrastra la cédula; doble clic para inspeccionar" aria-label="Cédula del paciente" style="aspect-ratio:${t.w}/${t.h};background-image:url('${assetUrl(t.src)}')">
  <span class="idt-photo" style="left:${ph[0]}%;top:${ph[1]}%;width:${ph[2]}%;height:${ph[3]}%">${photo}</span>
  ${f('surname',v.surname)}${f('names',v.names)}${f('doc',v.doc)}${f('sex',v.sex)}${f('birth',v.birth)}${f('nat',v.nat)}${f('place',v.place)}${f('civil',v.civil)}${f('issued',v.issued)}${f('expires',v.expires)}${f('run',v.run)}
  ${sg?`<span class="idt-sign" style="left:${sg[0]}%;top:${sg[1]}%;width:${sg[2]}%;height:${sg[3]}%">${identitySignatureSvg(p)}</span>`:''}
 </div>`;
}
function idHtml(p){
 if(p.kind==='rufus')return rufusCardHtml(true);
 if(p.noDocument)return '<div class="notice warning">Este paciente no porta un documento de identidad.</div>';
 if(p.kind==='tuguelFake')return `<div class="mclovin-fake-id draggable" data-drag="id" title="Documento presentado por Tuguel"><div class="mclovin-identity-photo">${subjectPortrait(p,'id')}</div><div class="mclovin-fields"><div class="mclovin-head"><b>HAWAII</b><span>DRIVER<br>LICENSE</span></div><div class="mclovin-number">NUMBER &nbsp;${escapeText(p.rut)}</div><div class="mclovin-rainbow"><p>NAME &nbsp;<b>TUGUEL PAGABA</b></p><p>DOB &nbsp;<b>${escapeText(p.birthDate)}</b> &nbsp; EXP &nbsp;<b>${escapeText(p.idExpires)}</b></p><p>SEX M &nbsp; EYES BRO &nbsp; HAIR BRO</p></div><p>ISSUED ${escapeText(p.idIssued)}</p><div class="mclovin-signature">T. Pagaba</div></div></div>`;
 assignPatientModel(p);
 const parts=p.name.trim().split(/\s+/);
 const names=p.kind==='specialCarlos'?'Carlos':p.firstNames|| (parts.length>1?parts.slice(0,-1).join(' '):parts[0]);
 const lastname=p.kind==='specialCarlos'?'Neira Ibacache':p.surnames||(parts.length>1?parts[parts.length-1]:'—');
 const dates=fictionalIdDates(p);
 const correctPhoto=p.kind==='specialCarlos'||p.idPortraitModel===p.portraitModel;
 const docTypes={
  CL:['CÉDULA DE','IDENTIDAD','REPÚBLICA DE CHILE','SERVICIO DE REGISTRO CIVIL E IDENTIFICACIÓN','RUN'],
  VE:['CÉDULA DE','IDENTIDAD','REPÚBLICA BOLIVARIANA DE VENEZUELA','IDENTIFICACIÓN NACIONAL','N.º'],
  HT:['CARTE','IDENTITÉ','RÉPUBLIQUE D’HAÏTI','DOCUMENT D’IDENTIFICATION','N.º'],
  AR:['DOCUMENTO','NACIONAL','REPÚBLICA ARGENTINA','DOCUMENTO NACIONAL DE IDENTIDAD','DNI'],
  PE:['DOCUMENTO','NACIONAL','REPÚBLICA DEL PERÚ','REGISTRO NACIONAL DE IDENTIFICACIÓN','DNI'],
  CN:['居民身份证','身份证','中华人民共和国','IDENTIFICACIÓN CIUDADANA','N.º'],
  IT:['CARTA','D’IDENTITÀ','REPUBBLICA ITALIANA','MINISTERO DELL’INTERNO','N.º'],
  DE:['PERSONAL','AUSWEIS','BUNDESREPUBLIK DEUTSCHLAND','PERSONALAUSWEIS','N.º']
 };
 const code=docTypes[p.nationalityCode]||ID_TEMPLATES[p.nationalityCode]?p.nationalityCode:'CL';
 if(ID_TEMPLATES[code]){
  const seed=(Number(p.portraitSeed)||0)>>>0,places=ID_BIRTHPLACES[code];
  const dd=s=>code==='NO'?String(s).replace(/\//g,'.'):s;
  return idTemplateHtml(p,code,{surname:lastname.toUpperCase(),names:names.toUpperCase(),doc:p.documentNumber,sex:p.idSex||'—',birth:dd(dates.birth),nat:code==='NO'?'NORSK':countryLabel(p),place:places?places[seed%places.length]:'',civil:idCivilStatus(p,dates),issued:dd(dates.issued),expires:dd(dates.expires),run:p.rut});
 }
 const cardFields=docTypes[code];
 return `<div class="chile-id-card idcard id-country-${code.toLowerCase()} draggable ${documentWearClass(p,'id')}" data-drag="id" title="Arrastra la cédula; doble clic para inspeccionar" aria-label="Cédula del paciente">
    <div class="chile-id-watermark">★</div>
    <div class="chile-id-head"><div class="chile-id-kind">${cardFields[0]}<br>${cardFields[1]}</div>${code==='CL'?'<span class="chile-flag"><i></i><i></i><i></i></span>':`<span class="country-insignia">${code}</span>`}<div class="chile-id-country">${cardFields[2]}<small>${cardFields[3]}</small></div></div>
    <div class="chile-id-main"><div class="chile-id-photo">${idPhotoFit(subjectPortrait(p,'id'))}</div>
    <div class="chile-id-fields"><label>APELLIDOS</label><b>${escapeText(lastname.toUpperCase())}</b><label>NOMBRES</label><b>${escapeText(names.toUpperCase())}</b>
    <div class="chile-id-duo"><div><label>NACIONALIDAD</label><span>${escapeText(countryLabel(p))}</span></div><div><label>SEXO</label><span>${escapeText(p.idSex||'—')}</span></div></div>
    <div class="chile-id-duo"><div><label>FECHA DE NACIMIENTO</label><span>${dates.birth}</span></div><div><label>N.º DOCUMENTO</label><span>${escapeText(p.documentNumber)}</span></div></div>
    <div class="chile-id-duo"><div><label>FECHA DE EMISIÓN</label><span>${dates.issued}</span></div><div><label>FECHA DE VENCIMIENTO</label><span>${dates.expires}</span></div></div></div>
    <div class="chile-id-mini" aria-label="Fotografía secundaria de seguridad, misma identidad que la fotografía principal">
      <div class="chile-id-mini-photo">${idPhotoFit(subjectPortrait(p,'id'))}</div>
      <span class="chile-id-mini-run">${escapeText(code==='CL'?p.rut:p.documentNumber)}</span>
    </div></div>
    <div class="chile-id-foot"><strong>${cardFields[4]} ${escapeText(code==='CL'?p.rut:p.documentNumber)}</strong><span class="chile-id-sign">${identitySignatureSvg(p)}</span></div>
   </div>`;
}

function canShowPatientId(p){return !p.noDocument&&(p.gaveId||game.idRequested)}
function eRxBarcodeSvg(p){
 let h=2166136261;for(const c of String(p.folio||'0')+'|'+String(p.rxDate||'')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}
 const rnd=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296};
 let x=6,bars='';
 while(x<226){const w=1+Math.floor(rnd()*3),gap=1+Math.floor(rnd()*2);bars+=`<rect x="${x}" y="4" width="${w}" height="52" fill="#192923"/>`;x+=w+gap}
 return `<svg class="ebar" viewBox="0 0 232 60" role="img" aria-label="Código de barras de la receta electrónica" preserveAspectRatio="none">${bars}</svg>`;
}
function eRxStatusHtml(p){return p.rxType==='ELECTRÓNICA'&&!p.qrValidation?btn('VALIDAR CÓDIGO','verify-qr','blue',p.done?'disabled':''):p.rxType==='ELECTRÓNICA'&&p.qrValidation==='valid'?'<p class="good">✓ Código validado</p>':electronicValidationFailed(p)?`<div class="notice warning" role="status"><b>RECETA ELECTRÓNICA NO VÁLIDA</b><p>${escapeText(p.qrFraudReason)}</p><p>Receta falsa. Decide cómo proceder en «Notificar o retener».</p></div>`:p.rxType==='ELECTRÓNICA'&&p.qrValidation==='expired'?`<div class="notice warn" role="status"><b>✕ CÓDIGO RECHAZADO · RECETA VENCIDA</b><p>${escapeText(p.qrExpiredNote||'La receta electrónica está vencida.')} No es una falsificación: devuélvela con el motivo «Receta vencida».</p></div>`:p.rxType==='ELECTRÓNICA'&&p.qrValidation==='invalid'?'<p class="warning">✕ Validación fallida: receta electrónica falsa.</p>':p.rxType==='ELECTRÓNICA'&&p.qrValidation==='dispensed'?btn('▣ RECETA DESPACHADA','show-used-qr','red'):''}
function eRxHtml(p){return `<div class="e-card draggable" data-drag="erx"><h3>▦ RECETA ELECTRÓNICA</h3><div class="ebar-wrap">${eRxBarcodeSvg(p)}<div class="ebar-num">${escapeText(p.folio||'')}</div></div><p class="center small">${escapeText(rxPatientName(p))} · RUT: ${prescriptionPatientId(p)}</p><div class="e-validate">${eRxStatusHtml(p)}</div></div>`}
function counterHtml(){const p=game.patients[game.patientIndex];if(!p)return '';if(p.kind==='donVictor')return donVictorHtml(p);if(p.kind==='carabineros')return carabinerosHtml(p);if(p.kind==='bribe')return bribeHtml(p);if(p.kind==='clubNocturno')return clubEncounterHtml(p);if(p.kind==='tarotera'||p.kind==='abuelo')return tarotEncounterHtml(p);if(isPaperEvent(p))return paperEncounterHtml(p);
 return `${stage('pharmacy',`ATENCIÓN DE PACIENTES · ${game.patientIndex+1}/${game.patients.length}`,`FILA: ${game.patients.length-game.patientIndex-1} · DÍA ${game.day}`,p.quote)}<div class="desk"><nav class="touch-document-tools" aria-label="Documentos del paciente">${btn('Ampliar y comparar','inspect','cream')}${!canShowPatientId(p)&&!game.idRequested&&!p.done?btn('Solicitar cédula','request-id','cream'):''}</nav><div class="desk-columns"><aside class="paper manual"><h3>▤ PROTOCOLOS</h3><p class="mini">Reglas de atención · Manual del juego</p>${btn('VER CATÁLOGO COMPLETO','catalog','cream')}<hr>${Object.entries(DRUGS).slice(0,8).map(([id,d])=>`<div class="ledger-row"><b>${escapeText(drugName(id))}</b><br><span class="mini">${d.kind==='SIMPLE'?'Receta simple':d.kind==='RETENIDA'||d.kind==='RETENIDA_COMUN'?'Receta retenida':'Receta cheque'} · ${d.pack}</span></div>`).join('')}</aside><div class="vstack">${prescriptionHtml(p)}${p.rxType==='ELECTRÓNICA'?eRxHtml(p):''}${p.kind==='chinese'||p.kind==='giftPaper'?`<div class="paper"><h3>PAPEL ENTREGADO</h3><p>${escapeText(p.note||'Papel ilegible')}</p><p class="mini">No corresponde a receta ni documento válido.</p></div>`:''}</div><div class="vstack panel-right"><div class="dark-card"><h3>IDENTIFICACIÓN</h3>${canShowPatientId(p)?idHtml(p):p.noDocument&&game.idRequested?'<p class="warning"><b>NO PORTA DOCUMENTO DE IDENTIDAD</b></p><p>Lo solicitaste, pero el paciente confirma que no lo trae.</p><p class="mini">Corresponde devolver la receta, sin denunciar automáticamente.</p>':`<p>${p.noDocument?'El paciente no tiene identificación consigo.':'El paciente aún no entregó cédula.'}</p><p class="mini">Solicita la identificación antes de tomar una decisión.</p>${btn('SOLICITAR CÉDULA','request-id','cream')}`}</div><div class="dark-card"><h3>FICHA DE IDENTIFICACIÓN</h3><p class="mini">Sexo registral confirmado en la ficha: <b>${escapeText(p.confirmedIdSex||'—')}</b></p><p class="tiny">Compáralo con el dato de la cédula. No se determina por apariencia.</p>${btn('▦ VER CALENDARIO','calendar','cream')}</div><div class="dark-card"><h3>STOCK DE LA FARMACIA</h3><p>${DRUGS[p.drug]?escapeText(drugName(p.drug)):'Sin medicamento válido'}</p><div class="stock-big">${DRUGS[p.drug]?.stockControl?game.stock[p.drug]+' cajas disponibles':'Sin control de stock en esta modalidad'}</div><p class="mini">Documento presentado: ${p.rxType==='CHEQUE'?'Cheque':p.rxType==='ELECTRÓNICA'?'Electrónica':'Blanca'}</p></div><div class="notice desktop-document-tip">Doble clic sobre una receta o cédula para ampliar y comparar. También puedes arrastrarlas.</div></div></div>${game.patientResult?resultHtml():''}</div>${game.patientResult?actionbar([['SIGUIENTE CLIENTE →','next-patient','green']]):actionbar([['✓ DISPENSAR','dispense','green'],['↶ DEVOLVER','return','amber'],['⌕ VERIFICAR','inspect','cream'],['⚠ NOTIFICAR O RETENER','notify','red']])}`
}
function resultHtml(){if(game.tutorial)return `<div class="notice ok" role="status">${escapeText(practiceStep()?.result||'')}</div>`;const r=game.patientResult;const dateIssue=!isPaperEvent(r.p)?idDocumentCheck(r.p):{status:'valid'};const reason=r.decision==='return'&&r.correct?(foreignPrescriptionIssue(r.p)|| (r.p.qrValidation==='invalid'?'Se devuelve por código electrónico inválido.':r.p.qrValidation==='dispensed'?(r.p.qrDisposition==='destroy'?'Código electrónico ya despachado: se destruyó la copia presentada. No habrá nuevas visitas por este folio.':'Código electrónico ya despachado: se devuelve la copia al paciente, que podría regresar con el mismo folio.'):r.p.noDocument?'Se devuelve porque el paciente no porta un documento de identidad. No corresponde denuncia policial.':dateIssue.status==='expired'?'Se devuelve porque la cédula está vencida.':dateIssue.status==='future'?'Se devuelve por fecha de emisión futura en la cédula.':sexFieldMismatch(r.p)?'Se devuelve para aclarar la discrepancia entre los datos registrales de la ficha y la cédula.':r.p.kind==='typo'?'Se devuelve por un dígito incorrecto en el RUT.':r.p.kind==='different'?'Se devuelve por discrepancia importante de RUT.':['wrongtype','wrongtypeRepeat'].includes(r.p.kind)?'Se devuelve porque la condición de venta exige receta cheque y no receta blanca.':r.p.kind==='underage'?'Se devuelve por requisito de edad: no se entregan controlados a menores.':r.p.kind==='expired'?'Se devuelve porque la receta se emitió fuera del plazo aceptado en el caso.':r.p.kind==='fakeDoctor'?'Se devuelve porque no fue posible verificar al prescriptor.':r.p.kind==='double'?'Se devuelve por receta ya utilizada.':r.p.kind==='tuguelExpired'?'Se devuelve porque la cédula de identidad está vencida. No corresponde notificar a la policía.':r.p.kind==='fakeid'?'Se devuelve por discrepancia de fotografía.':'Se devuelve para aclaración documental.')):'';const retentionReason=r.decision==='retain'&&r.correct?('Se retiene por indicios documentales que requieren verificación sanitaria.') : '';const resultTone=r.decision==='dispense'?'':r.correct?'ok':'';if(r.decision==='dispense'&&!r.idNotice&&!r.noStock&&!r.gift)return '';return `<div class="notice ${resultTone}"><b>${r.decision==='dispense'?(r.noStock?'INTENTO DE DESPACHO REGISTRADO':'DISPENSACIÓN REGISTRADA'):r.decision==='return'?'RECETA DEVUELTA':r.decision==='police'?'AVISO A POLICÍA':r.decision==='seremi'?'RECETA NOTIFICADA A SEREMI':r.decision==='keep-paper'?'PAPEL GUARDADO':'RECETA RETENIDA'}</b><p>${r.decision==='dispense'?(r.noStock?'Faltan unidades en el inventario y no se hizo una entrega. Devuelve la receta con el motivo «Stock insuficiente»: si la receta estaba en regla, cuenta como strike.':'La dispensación quedó registrada.'):'La atención quedó registrada. Revisa el motivo documental indicado cuando corresponda.'}</p>${r.returnReason?`<p class="${r.correct?'good':'warning'}"><b>Motivo registrado:</b> ${escapeText(returnReasonLabel(r.returnReason))}. ${r.correct?'Motivo válido.':'El motivo elegido no justifica la devolución en este caso.'}</p>`:reason?`<p class="good"><b>${escapeText(reason)}</b></p>`:''}${r.retainedWithoutNotice?'<p class="good">La receta queda en la farmacia. El paciente se retira y la atención continúa.</p>':retentionReason?`<p class="good"><b>${escapeText(retentionReason)}</b></p>`:''}${r.notificationReason?`<p class="good">${escapeText(r.notificationReason)} · notificación registrada.</p>`:''}${r.idNotice?'<p class="warning">Advertencia de fiscalizador encubierto por no solicitar cédula. Sin multa ni infracción.</p>':''}${r.gift?`<p class="good">El paciente dejó un obsequio: <b>${escapeText(r.gift)}</b>.</p>`:''}${r.decision==='dispense'&&!r.noStock&&DRUGS[r.p.drug]?`<p>${DRUGS[r.p.drug].book||DRUGS[r.p.drug].exclusive?'Stock actualizado: '+drugName(r.p.drug)+' · '+game.stock[r.p.drug]+' cajas.':DRUGS[r.p.drug].kind==='RETENIDA_COMUN'?'Receta archivada.':''}</p>`:''}</div>`}
const CARABINEROS_CHANCE=0.08,CARABINEROS_FIRST_DAY=7;
const CARABINEROS_LINES={
 dia:[
  '«Buenas tardes», responde Cabo Carahue. Cabo Azucarinas lo codea: «Dijo días, cabo». «Ah, claro. Buenos días… y tardes». Se retiran marcando el paso.',
  'Cabo Azucarinas anota en una libretita: «saludo recibido: días». Cabo Carahue pregunta qué anotó. «Días». Se van conformes.',
  '«¡Buenos días!», responden los dos al mismo tiempo, y luego se quedan mirando el reloj sin saber si es verdad. Se van igual.'
 ],
 tarde:[
  '«¿Tardes? Pero si recién desayuné», dice Cabo Carahue. Cabo Azucarinas: «Eso lo decidimos nosotros». Se retiran.',
  'Los cabos se miran. «Buenas tardes», repiten, y se van marcando el paso, uno medio segundo antes que el otro.',
  'Cabo Azucarinas se emociona: «¡Alguien que sí sabe la hora!». Cabo Carahue revisa su muñeca desnuda. Se van felices.'
 ]
};
function carabinerosHtml(p){
 const result=game.patientResult;
 const content=result
  ? `<p role="status">${escapeText(result.message)}</p>${btn('Siguiente paciente','next-patient','green')}`
  : `<div class="btn-row">${btn('Decirles buenos días','greet-carabineros','green','data-greet="dia"')}${btn('Decirles buenas tardes','greet-carabineros','green','data-greet="tarde"')}</div>`;
 return `${stage('pharmacy','CABO AZUCARINAS Y CABO CARAHUE',`DÍA ${game.day}`,result?'':p.quote)}<section class="content"><div class="paper don-victor-visit">${content}</div></section>`;
}
function greetCarabineros(kind){
 const patient=game.patients[game.patientIndex];
 if(game.scene!=='counter'||patient?.kind!=='carabineros'||patient.done||game.patientResult)return;
 const k=kind==='tarde'?'tarde':'dia',pool=CARABINEROS_LINES[k];
 patient.done=true;
 // Sin importar el saludo que reciban, al irse dicen siempre una despedida y le desean suerte en el turno.
 const farewell=Math.random()<.5?'Que tenga un buen día':'Que tenga una buena tarde';
 game.patientResult={message:`${pool[Math.floor(Math.random()*pool.length)]} Antes de salir dicen los dos: «${farewell}, suerte en el turno». Y te dejan un regalo: un Optimus Pan, porque les caes bien.`,greeting:k,farewell,gift:OPTIMUS_PAN};
 game.pendingGift={day:game.day,item:OPTIMUS_PAN,event:OPTIMUS_EVENT,effect:'sin uso',used:false};
 ui.modal='gift-reveal';
 record(`Les dijiste ${k==='dia'?'buenos días':'buenas tardes'} a Cabo Azucarinas y Cabo Carahue. Te regalaron un Optimus Pan.`);
 save();render();
}
function donVictorHtml(p){
 const result=game.patientResult;
 const giveLabel=`<img class="donation-coin" src="${assetUrl('assets/gifts/moneda-100.png')}" alt="" width="32" height="32">Darle 100 pesos`;
 const content=result
  ? `<p role="status">${escapeText(result.message)}</p>${btn('Siguiente paciente','next-patient','green')}`
  : `<div class="btn-row">${btn(giveLabel,'give-don-victor','green donation-button',game.cash<VICTOR_DONATION?'disabled title="Necesitas $100"':'')}${btn('No darle 100 pesos','decline-don-victor','cream')}</div>`;
 return `${stage('pharmacy','DON INVICTUS',`DÍA ${game.day}`,result?'':p.quote)}<section class="content"><div class="paper don-victor-visit">${content}</div></section>`;
}
function clubEncounterHtml(p){
 const card=assetUrl('assets/gifts/club-nocturno-especial.png');
 const egg=assetUrl('assets/gifts/huevo-corona-simple.png');
 return `${stage('pharmacy','PRÍNCIPE EGG · CLUB NOCTURNO',`DÍA ${game.day} · Sin receta`,p.quote)}<section class="content"><div class="content-grid special-paper-grid"><div class="paper special-club-card"><h2>UNA TARJETA INESPERADA</h2><div class="special-paper-art"><img src="${card}" alt="Tarjeta del club nocturno con la Tía Turbina" draggable="false"></div><p>El visitante deja una tarjeta sobre el mesón. No solicita medicamentos ni presenta receta.</p><p class="mini">Puedes conservarla en el inventario de regalos o devolverla.</p></div><div class="dark-card special-club-id"><h2>IDENTIFICACIÓN</h2>${game.idRequested?`<div class="club-id-stack"><div class="special-paper-art egg-art"><img src="${egg}" alt="Huevo común con una corona pequeña tallada" draggable="false"></div><p>Primero saca un huevo con una corona grabada… y luego, además, un carnet de identidad noruego.</p><div class="club-id-card">${idHtml(p)}</div><p class="small muted">El huevo no es un documento de identidad. El carnet sí es un documento extranjero.</p></div>`:`<p>No presentó documento de identidad.</p><p>Si quieres comprobar quién es, puedes pedírselo.</p>${btn('SOLICITAR IDENTIFICACIÓN','request-id','cream')}`}</div></div>${game.patientResult?resultHtml():''}</section>${game.patientResult?actionbar([['SIGUIENTE CLIENTE →','next-patient','green']]):actionbar([['DEVOLVER TARJETA','return','amber'],['GUARDAR EN REGALOS','keep-paper','green']])}`;
}
function tarotEncounterHtml(p){
 const sweet=p.kind==='abuelo';
 const card=assetUrl(sweet?'assets/gifts/bagoncito-grande.png':'assets/gifts/carta-tarot-grande.png');
 return `${stage('pharmacy','VISITA INESPERADA · UN REGALO',`DÍA ${game.day} · Sin receta`,p.quote)}<section class="content"><div class="content-grid special-paper-grid"><div class="paper special-club-card"><h2>${sweet?'UN DULCE PARA EL ÁNIMO':'UNA CARTA DE TAROT'}</h2><div class="special-paper-art"><img src="${card}" alt="${sweet?'Chocolate Bagoncito de Funa':'Carta de tarot «The Brain»'}" draggable="false"></div><p>${sweet?'El visitante deja un chocolate sobre el mesón. No solicita medicamentos ni presenta receta.':'La visitante deja una carta sobre el mesón. No solicita medicamentos ni presenta receta.'}</p><p class="mini">Puedes aceptarlo como obsequio o devolverlo.</p></div><div class="dark-card"><h2>UNA VISITA EXTRAÑA</h2><p>${sweet?'No tiene utilidad sanitaria. Es un dulce que puedes comer tú o llevarle a Charlitos; también se puede vender.':'No tiene ninguna utilidad sanitaria. Aceptarla la añade a «Regalos de pacientes» y se puede vender.'}</p></div></div>${game.patientResult?resultHtml():''}</section>${game.patientResult?actionbar([['SIGUIENTE CLIENTE →','next-patient','green']]):actionbar([['DEVOLVER','return','amber'],['ACEPTAR REGALO','keep-paper','green']])}`;
}
function paperEncounterHtml(p){return `${stage('pharmacy','VISITA INESPERADA',`DÍA ${game.day} · Sin receta`,p.quote)}<section class="content"><div class="content-grid"><div class="paper paper-special"><div class="eyebrow">PAPEL ENTREGADO · NO ES RECETA</div><h2>${p.kind==='chinese'?'纸条':'Tarjeta sin identificación'}</h2><div class="foreign-symbols">${p.kind==='chinese'?'有时候，只有翻译才能理解一些事情。':'CUPÓN PROMOCIONAL · CLUB DE ADULTOS'}</div><p class="mini">No contiene un medicamento, una dosis ni datos de prescriptor.</p></div><div class="dark-card"><h2>UNA VISITA EXTRAÑA</h2><p>${p.kind==='chinese'?'El visitante solo habla chino. No hay intérprete ni documentación médica. Puedes devolver el papel o guardarlo como recuerdo.':'Un desconocido entra para dejarte una tarjeta que no solicitaste. No tiene ninguna utilidad sanitaria.'}</p><p class="small muted">Guardar el papel lo añade a «Regalos de pacientes», no al libro de control.</p>${p.kind==='chinese'?(game.idRequested?`<div class="special-paper-art wood-art"><img src="${assetUrl('assets/patients/nomeh_document.webp')}" alt="Tablilla china tallada con la cara de No-Meh Wei"></div>`:btn('SOLICITAR IDENTIFICACIÓN','request-id','cream')):''}${p.kind==='chinese'?btn('TRADUCIR PAPEL','translate-paper','amber'):''}</div></div>${game.patientResult?resultHtml():''}</section>${game.patientResult?actionbar([['SIGUIENTE CLIENTE →','next-patient','green']]):actionbar([['DEVOLVER PAPEL','return','amber'],['GUARDAR EN REGALOS','keep-paper','cream']])}`}
function bribeHtml(p){let has=game.hidden.clonazepam2||0;return `${stage('pharmacy','EVENTO ESPECIAL · OFERTA CLANDESTINA','Cliente sin receta',p.quote)}<section class="content"><div class="content-grid"><div class="paper"><h2>UNA OFERTA EXTRAÑA</h2><p>El cliente solicita <b>clonazepam 2 mg</b> sin receta y ofrece <b>$50.000</b>.</p><p>La farmacia conserva <b>${has} caja(s)</b> sobrantes de un pedido sin regularizar.</p><p class="mini">Esta situación es ficticia. La dispensación sin receta no está autorizada.</p></div><div class="dark-card"><h2>DECISIÓN ÉTICA</h2><p>Rechazar mantiene tu integridad. Aceptar puede generar dinero, pérdida de registros, una investigación o consecuencias narrativas muy graves.</p><p class="small warning">Probabilidad secreta: 3% de fiscalizador encubierto entre encuentros clandestinos elegibles.</p></div></div>${game.patientResult?`<div class="notice ${game.gameOver?'warn':'ok'}">${escapeText(game.patientResult.message)}</div>`:''}</section>${game.gameOver?actionbar([['REINICIAR PARTIDA','new','red']]):game.patientResult?actionbar([['SIGUIENTE PACIENTE','next-patient','green']]):actionbar([['RECHAZAR LA OFERTA','reject-bribe','green'],['⚠ NOTIFICAR','notify','amber'],['ACEPTAR $50.000','accept-bribe','red']])}`}
function folioAlertsHtml(){
 const alerts=game.notifications.filter(n=>n.day<=game.day&&(n.key==='stolen-3472'||n.folioAlert));
 return `<h3>FOLIOS NO VÁLIDOS · AVISOS</h3>${alerts.length
  ? `<ul>${alerts.map(n=>`<li>${escapeText(n.key==='stolen-3472'?STOLEN_FOLIO_ALERT:n.body)}</li>`).join('')}</ul>`
  : '<p class="small">Todavía no hay avisos de folios no válidos.</p>'}`;
}
function sisResultHtml(p){
 const {status,registered,identityMatches}=sisPrescriptionStatus(p);
 const copy={
  match:registered?.canPrescribe===false
   ?p.claimedTitle===registered.title
    ?['⚠ PROFESIONAL NO HABILITADO PARA PRESCRIBIR',`El título coincide con el SIS. En este caso, ${escapeText(prescriberNameOnPrescription(p))} no está habilitado para emitir esta receta. En «Notificar o retener», elige «Ejercicio ilegal de la profesión médica».`]
    :['⚠ TÍTULO DECLARADO NO COINCIDE',`La receta dice «Médico Cirujano». El SIS registra a ${escapeText(prescriberNameOnPrescription(p))} como Tecnólogo Médico. En «Notificar o retener», elige «Ejercicio ilegal de la profesión médica».`]
   :['✓ PROFESIONAL REGISTRADO','El nombre y el RUT coinciden. Puedes cotejar el título y la firma de referencia.'],
  'signature-mismatch':['⚠ FIRMA NO COINCIDE · RECETA FALSA',
   (identityMatches?'El nombre y el RUT coinciden con el registro. ':'')+
   'La firma de la receta es distinta de la firma registrada. En «Notificar o retener», elige «Avisar a SEREMI» por receta presuntamente falsificada.'],
  typo:['⚠ RUT DEL PRESCRIPTOR MAL ESCRITO','El prescriptor existe en el registro. El RUT de la receta tiene un carácter errado. '+(p.rxType==='ELECTRÓNICA'
   ?'Comprueba la discrepancia en el verificador de recetas electrónicas.'
   :'Devuelve la receta y solicita que se emita nuevamente con el RUT correcto.')],
  unknown:p.prescriber===GROOMING_NAME?['⛔ PRESCRIPTORA INHABILITADA · RECETA NO VÁLIDA','La Dra. Alice Grooming fue detenida y ya no puede emitir recetas. Rechaza toda receta suya y notifica a SEREMI.']:['⚠ SIN COINCIDENCIA EN EL REGISTRO · RECETA FALSA','El prescriptor indicado no existe en el registro del juego. Notifica a SEREMI por falsificación de receta.'],
  mismatch:['⚠ NOMBRE Y RUT NO COINCIDEN · RECETA FALSA','El RUT de la receta no corresponde al profesional indicado. Notifica a SEREMI por falsificación de receta.'],
  incomplete:['⚠ DATOS DEL PRESCRIPTOR INCOMPLETOS','Falta un dato necesario para verificar al profesional. '+(p.rxType==='ELECTRÓNICA'
   ?'Consulta el verificador de recetas electrónicas.'
   :'Devuelve la receta y solicita que se emita con los datos completos.')]
 };
 const [title,explanation]=copy[status];
 const stolen=isStolenPrescription(p);
 const stolenNotice=stolen?`<div class="notice warn" role="status"><b>⚠ FOLIO ROBADO · RECETA FALSA</b><p>El folio ${escapeText(p.folio)} pertenece al talonario denunciado como robado. En «Notificar o retener», elige «Avisar a SEREMI» por receta presuntamente falsificada.</p>${status==='typo'?'<p>El RUT del prescriptor también tiene un carácter errado.</p>':''}</div>`:'';
 const showResult=!stolen||status==='signature-mismatch'||status==='mismatch'||status==='unknown';
 const reference=registered?`<div class="form-line"><label>RUT registrado en SIS</label><div class="field static-field">${escapeText(registered.rut)}</div></div><div class="form-line"><label>Título acreditado</label><div class="field static-field">${escapeText(registered.title)}</div></div><div class="form-line"><label>Firma registrada</label><div class="field static-field ink-sign">${SIGNATURE_IDS[p.prescriber]===undefined?`<span class="ink-sign">${escapeText(registered.signature)}</span>`:signatureArtwork(p.prescriber,false)}</div></div>`:'';
 const presentedSignature=status==='signature-mismatch'?`<div class="form-line"><label>Firma en la receta</label><div class="field static-field ink-sign">${prescriptionSignatureArtwork(p)}</div></div>`:'';
 return `${stolenNotice}${showResult?`<div class="notice ${status==='match'&&registered?.canPrescribe!==false?'ok':'warn'}" role="status"><b>${title}</b><p>${explanation}</p></div>`:''}${reference}${presentedSignature}`;
}
function prescriptionErrorForCall(p){
 return unauthorizedPrescriberCase(p)||isStolenPrescription(p)||prescriptionFieldReturnReasons(p).length>0||prescriberIdentityIsFalse(lookupPrescriber(p).status)||
  !validPrescriptionSignature(p)||['invalid','fraud'].includes(p.qrValidation);
}
function prescriptionCallResultHtml(p){
 if(!p.callStatus)return '';
 if(p.callStatus==='unanswered')return '<p class="small warning" role="status">No hubo respuesta. Revisa los documentos y los avisos.</p>';
 const responder=p.callResponder==='secretary'?'La secretaria':'El médico';
 if(p.callRejected&&unauthorizedPrescriberCase(p)){
  const finding=p.kind==='podiatristRx'?'La emisora es podóloga y no está habilitada para indicar este antibiótico.':declaresTechnologistTitle(p)?'El emisor es tecnólogo médico y no está habilitado para prescribir en este caso.':'El título declarado en la receta no coincide con el del emisor.';
  return `<p class="small warning" role="status">${finding} En «Notificar o retener», elige «Ejercicio ilegal de la profesión médica».</p>`;
 }
 const result=p.callRejected
  ? `${p.prescriberRegistered===false?'La secretaria no reconoce al prescriptor ni la receta.':responder+' confirma la identidad del prescriptor, pero desconoce la receta.'} Receta falsa confirmada. Avisa a SEREMI por receta presuntamente falsificada.`
  : `${responder} confirma la identidad del prescriptor y reconoce la receta.`;
 return `<p class="small ${p.callRejected?'warning':'good'}" role="status">${result}</p>`;
}
function callPrescriptionOffice(p){
 if(!p||p.done||!p.folio||!p.prescriber||isPaperEvent(p)||p.qrValidation==='dispensed'){toast('No hay una receta activa para consultar.');return}
 if(phoneBroken()){toast(game.repairs?.phone?'El teléfono está descompuesto: repáralo en casa para volver a llamar.':'El teléfono está roto: hoy no se puede llamar al médico.');return}
 if(p.callStatus)return;
 if(unauthorizedPrescriberCase(p)){toast('Quien firma no es médico: no corresponde llamar a consulta.');return}
 const roll=Math.random();
 const responder=game.tutorial?'doctor':p.kind==='gordon'?(roll<0.5?'doctor':'secretary'):roll<0.15&&p.prescriberRegistered!==false?'doctor':roll>=0.15&&roll<0.25?'secretary':null;
 p.callStatus=responder?'answered':'unanswered';
 p.callResponder=responder;
 p.callAttempts=1;
 if(game.tutorial&&practiceStep()?.key==='call')game.tutorial.hint=3;
 p.callRejected=Boolean(!game.tutorial&&responder&&p.kind!=='chemy'&&p.kind!=='cifunando'&&p.kind!=='veniai'&&p.kind!=='gordon'&&p.kind!=='minorGuardian'&&(prescriptionErrorForCall(p)||Math.random()<0.20));
 game.patientVerified=Boolean(responder);p.doctorVerified=responder==='doctor';
 record(!responder?`Llamada sin respuesta · folio ${p.folio}.`:
  `${responder==='secretary'?'La secretaria':'El médico'} ${p.callRejected?'desconoció':'reconoció'} la receta · folio ${p.folio}.`);
 save();render();
}
function compareDocumentsHtml(p){
 const showId=canShowPatientId(p);
 const foreign=p.nationalityCode&&p.nationalityCode!=='CL';
 const dates=showId&&p.kind!=='rufus'?fictionalIdDates(p):null;
 return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="compare-title"><div class="modal compare-documents">
  <div class="section-head"><h2 id="compare-title">COMPARAR DOCUMENTOS</h2>${btn('Cerrar','close-modal','cream')}</div>
  <div class="compare-columns">
   <section class="paper"><h3>Receta</h3><dl>
    <dt>Paciente</dt><dd>${escapeText(rxPatientName(p))}</dd>
    <dt>${foreign?'DNI o RUT indicado':'RUT'}</dt><dd>${prescriptionPatientId(p)||'—'}</dd>
    <dt>Fecha de emisión</dt><dd>${escapeText(p.rxDate)}</dd>
    <dt>Folio</dt><dd>${escapeText(p.folio)}</dd>
    <dt>Prescriptor</dt><dd>${escapeText(p.prescriber)}</dd>
    <dt>RUT del prescriptor</dt><dd>${escapeText(p.prescriberRut||'—')}</dd>
   </dl></section>
   <section class="paper"><h3>Identificación</h3>${showId&&p.kind==='rufus'?rufusCardHtml():showId?`<dl>
    <dt>Titular</dt><dd>${escapeText(p.name)}</dd>
    <dt>${foreign?'DNI':'RUT'}</dt><dd>${escapeText(foreign?p.documentNumber:p.rut)}</dd>
    <dt>Fecha de emisión</dt><dd>${escapeText(dates.issued)}</dd>
    <dt>Vencimiento</dt><dd>${escapeText(dates.expires)}</dd>
    <dt>Nacimiento</dt><dd>${escapeText(dates.birth)}</dd>
    <dt>Sexo en cédula / ficha</dt><dd>${escapeText(p.idSex||'—')} / ${escapeText(p.confirmedIdSex||'—')}</dd>
   </dl>`:`<p>${p.noDocument?'El paciente no porta identificación.':'Solicita la identificación en el mesón.'}</p>`}</section>
  </div></div></div>`;
}
function inspectHtml(){const p=game.patients[game.patientIndex];
 return `${stage('pharmacy','MODO INSPECCIÓN','Comparación libre de documentos',p.quote)}<section class="content" id="document-review"><div class="section-head"><h2>INVESTIGACIÓN DOCUMENTAL</h2><span class="keytip">ESC = VOLVER · DOBLE CLIC EN UN DOCUMENTO</span></div><div class="chips"><span class="chip">Aumento: <b>${ui.inspectZoom}%</b></span>${btn('− ZOOM','zoom-out','dark')}${btn('+ ZOOM','zoom-in','dark')}${btn('▧ VERIFICAR IDENTIDAD','verify-identity','blue',!canShowPatientId(p)?'disabled':'')}${btn('▦ CALENDARIO','calendar','cream')}</div><div class="inspect-area"><div class="inspect-doc"><div style="zoom:${ui.inspectZoom/100}">${prescriptionHtml(p)}</div></div><div class="vstack"><div class="dark-card"><h3>CÉDULA / ARCHIVO</h3>${canShowPatientId(p)?idHtml(p):p.noDocument?'<p class="warning">Paciente sin DNI. No es posible verificar su identidad; corresponde devolver la receta.</p>':'<p>Falta cédula. Regresa al mesón para solicitarla.</p>'}<hr>${folioAlertsHtml()}</div><div class="dark-card"><h3>VERIFICACIONES</h3>${btn('COMPARAR DOCUMENTOS','compare','cream')}<p class="small">${game.patientVerified?'✓ Consulta al prescriptor realizada.':'Aún no se ha contactado al prescriptor.'}</p>${btn(p.identityScan?'▧ RESULTADO DE HUELLA':'▧ VERIFICAR IDENTIDAD','verify-identity','blue',!canShowPatientId(p)?'disabled':'')}
 <p class="tiny muted">Comparación de huella y cédula. Los cambios de cabello, edad y vestimenta no alteran la identidad.</p>
 ${p.identityScan?`<div class="fingerprint-mini ${p.identityScan==='match'?'matched':'unmatched'}">${p.identityScan==='match'?'● HUELLA COINCIDENTE':'● HUELLA NO COINCIDENTE'}</div>`:''}
 ${sisAvailable()?btn('▣ ABRIR REGISTRO SIS','sis','green'):''}<p class="tiny muted">Respuestas por llamada: médico 15 % si está registrado o secretaria 10 %. Un intento por atención. No se llama si quien firma no es médico (tecnólogo médico, podólogo).</p>${btn(unauthorizedPrescriberCase(p)?'☎ NO SE LLAMA · NO ES MÉDICO':p.callStatus?'☎ LLAMADA REALIZADA':phoneBroken()?'☎ TELÉFONO ROTO':'☎ LLAMAR AL MÉDICO','call-doctor','blue',p.callStatus||unauthorizedPrescriberCase(p)||phoneBroken()?'disabled':'')}${prescriptionCallResultHtml(p)}</div></div></div></section>${actionbar([['← VOLVER AL MESÓN','back-counter','cream'],['⚠ NOTIFICAR O RETENER','notify','red'],['? MANUAL','manual','dark']])}`}
function medicineCartonSvg(drugId,number,{damaged=false,wrong=false,laboratory='Tulab'}={}){
 const drug=DRUGS[drugId]||DRUGS.clonazepam2;
 const name=drug.name.toUpperCase();
 const strength=drug.mg;
 const isChicle=laboratory==='Chicle';
 const template=assetUrl(isChicle?'assets/cartons/chicle_blank.webp':'assets/cartons/tulab_blank.webp');
 const words=name.split(/\s+/);
 let a=name,b='';
 if(name.length>17&&words.length>1){
  const midway=Math.max(1,Math.ceil(words.length/2));
  a=words.slice(0,midway).join(' ');b=words.slice(midway).join(' ');
 }
 const maxW=isChicle?226:268; // ancho útil antes del logo (Chicle) o de la mancha naranja (Tulab)
 const fitFont=(txt,f)=>Math.max(15,Math.min(f,Math.floor(maxW/(Math.max(txt.length,1)*0.6))));
 const font=fitFont(a,a.length>20?22:a.length>16?26:a.length>12?33:a.length>8?37:43);
 const bFont=b?fitFont(b,Math.min(27,font)):0;
 const fill=isChicle?'#f7f8ff':'#153d7e';
 const shadow=isChicle?'#142a6b':'#fef4e4';
 const mgFont=Math.max(16,Math.min(String(strength).length>10?26:(b?30:36),Math.floor(maxW/(String(strength).length*0.58))));
 const y1=b?118:138;
 const y2=b?151:138;
 const mgY=b?189:186;
  let packTxt=String(drug.pack||'30 comprimidos');
 if(packTxt.length>16)packTxt=packTxt.replace(/ de liberación prolongada/,' lib. prolongada').replace(/comprimidos/g,'compr.').replace(/cápsulas/g,'cáps.').replace(/transdérmicos/,'transd.');
 packTxt=packTxt.slice(0,28);
 const packFont=Math.max(14,Math.min(22,Math.floor(172/(packTxt.length*0.52))));
 const pack=escapeText(packTxt);
 const spineTxt=name.length>26?name.slice(0,25)+'…':name;
 const spineFont=Math.max(9,Math.min(15,Math.floor(150/(spineTxt.length*0.62))));

 return `<svg class="carton-svg ${isChicle?'chicle-carton':'tulab-carton'}" viewBox="0 0 600 300" role="img" aria-label="Caja ${isChicle?'Laboratorio Chicle':'Tulab'} ${escapeText(name)} ${escapeText(strength)}">
  <image href="${template}" x="0" y="0" width="600" height="300" preserveAspectRatio="none"/>
  <g font-family="Arial,Helvetica,sans-serif" font-weight="900" fill="${fill}" stroke="${shadow}" paint-order="stroke fill" stroke-width="1">
  <text x="116" y="${y1}" font-size="${font}" letter-spacing="-.6" textLength="${Math.min(maxW,Math.round(a.length*font*.6))}" lengthAdjust="spacingAndGlyphs">${escapeText(a)}</text>
  ${b?`<text x="116" y="${y2}" font-size="${bFont}" textLength="${Math.min(maxW,Math.round(b.length*bFont*.6))}" lengthAdjust="spacingAndGlyphs">${escapeText(b)}</text>`:''}
  <text x="118" y="${mgY}" font-size="${mgFont}">${escapeText(strength)}</text>
  </g>
  <text x="140" y="${!isChicle&&packTxt.length>14?223:228}" fill="${fill}" font-size="${packFont}" font-weight="700" font-family="Arial,sans-serif">${pack}</text>
  <circle cx="116" cy="220" r="15" fill="none" stroke="${fill}" stroke-width="3"/><path d="M105 230 L126 209" stroke="${fill}" stroke-width="3"/>
  <text x="51" y="148" transform="rotate(-90 51 148)" text-anchor="middle" fill="${isChicle?'#f5f8fe':'#f8e5d1'}" font-size="${spineFont}" font-weight="800" font-family="Arial,sans-serif">${escapeText(spineTxt)}</text>
  ${damaged?'<path d="M320 83 L315 111 L340 132 L327 168 L351 198" fill="none" stroke="#80282d" stroke-width="5" stroke-linecap="square"/>':''}
 </svg>`;
}
function receiveHtml(){if(!game.delivery)game.delivery=makeDelivery();if(!game.delivery)return `${stage('stockroom','RECEPCIÓN DE PEDIDOS','Hoy no llegó ninguna entrega')}<section class="content"><div class="paper"><h2>SIN ENTREGAS HOY</h2><p>Interfurry ya no repone. Los medicamentos se piden en <b>MercaFarma.cl</b> (TIENDA EN LÍNEA, en la casa) y la caja llega a la jornada siguiente.</p></div></section>${actionbar([['CONTINUAR','no-delivery','green']])}`;const d=game.delivery,plan=receivePlan(d);if(!Array.isArray(d.packItems)||d.packItems.length!==d.actual)d.packItems=buildDeliveryPackItems(d);let shown=game.boxOpened;
 let cards=shown?Array.from({length:Math.min(8,d.actual)},(_,i)=>{const item=d.packItems[i]||{drug:d.drug,laboratory:pickAltLaboratory(i),damaged:false};return `<button class="medicine-box-visual ${game.inspectedPacks.includes(i)?'examined':''}" style="--box-order:${i}" data-action="inspect-pack" data-pack="${i}" title="Examinar caja real">${medicineCartonSvg(item.drug,i,{damaged:item.damaged,laboratory:item.laboratory})}<span class="medbox-caption">CAJA ${i+1}${game.inspectedPacks.includes(i)?' · ✓ REVISADA':''}</span></button>`}).join(''):'';
 return `${stage('stockroom','RECEPCIÓN DE PEDIDOS',`Guía ${d.id} · Compara el contenido con el documento`)}<section class="content"><div class="content-grid"><div class="paper"><h2>GUÍA DE DESPACHO</h2><p class="mini">Guía de despacho · ${escapeText(d.id)}</p><hr><p><b>Proveedor:</b> ${escapeText(d.regular||d.mf?d.name:'Entrega especial de rectificación')}</p><p><b>Fecha:</b> ${dateOf(game.day)}</p>${d.lines?`<p><b>DETALLE DE LA GUÍA</b></p>${d.lines.map(r=>`<p>• ${escapeText(drugName(r.drug))} · ${r.expected} caja(s)</p>`).join('')}`:`<p><b>Producto:</b> ${escapeText(drugName(d.drug))}</p><p><b>Presentación:</b> ${escapeText(DRUGS[d.drug].pack)}</p>`}<p><b>Envases admitidos:</b> Tulab / Laboratorio Chicle</p><h2 class="right">${d.expected} CAJAS</h2>${d.mf?'<p class="mini right">Pagado en línea · MercaFarma.cl</p>':''}${d.regular?`<p class="mini right">Factura: ${pesos(d.expected*BOX_PRICE)} (${pesos(BOX_PRICE)} por caja)</p>`:''}<p class="mini">${d.regular||d.mf?'Verifica cantidad, concentración e integridad antes de aceptar.':'Entrega vinculada a una incidencia anterior: '+d.ref}</p></div><div class="dark-card"><h2>REVISIÓN FÍSICA</h2><div class="pkg-wrap">${!shown?`<button class="shipping-box shipping-sprite" data-action="open-box" aria-label="${d.mf?'Abrir caja de cartón de MercaFarma.cl':'Abrir caja de cartón: Controlados, distribuido por Interfurry'}"><img class="shipping-icon" src="${assetUrl(d.mf?'assets/shipping_box_mf.webp':'assets/shipping_box.webp')}" alt="" width="720" height="517"><span class="shipping-cta">ABRIR CAJA DE CARTÓN</span></button>`:cards}</div>${shown?`<div class="notice">Envases revisados: ${game.inspectedPacks.length}/${Math.min(8,d.actual)}.</div>`:'<p class="small muted">Haz clic en la caja para abrirla. Luego revisa los envases.</p>'}</div></div>${shown?`<div class="count-board" style="margin-top:16px"><div class="count-grid"><div class="count-tile"><small>GUÍA DOCUMENTA</small><b>${d.expected}</b></div><div class="count-tile"><small>REVISADAS</small><b>${game.inspectedPacks.length}</b></div><div class="count-tile"><small>TOTAL EN LA CAJA</small><b>${d.actual}</b></div></div><p>Compara guía, contenido e integridad antes de decidir.</p></div>`:''}</section>${actionbar([['✓ INGRESAR PEDIDO','accept-order','green',shown?'':'disabled'],['! REPORTAR DIFERENCIA','report-order','red',shown?'':'disabled'],['▣ LIBRO DE CONTROL','book','cream'],['← VOLVER','back-receive','dark']])}`}
function bookHtml(){let id=DRUGS[ui.selectedDrug]?.book?ui.selectedDrug:CONTROLLED_IDS[0];let d=DRUGS[id];return `${stage('book','LIBRO DE CONTROL',`Cada presentación posee folios y saldos independientes`)}<section class="content"><div class="section-head"><h2>REGISTROS FARMACÉUTICOS</h2><div class="btn-row">${btn('← VOLVER A LA PANTALLA ANTERIOR','book-counter','cream')}</div></div><div class="split"><div class="paper"><h2>LIBRO FÍSICO</h2><div class="form-line"><label>Seleccionar presentación</label><select class="field" id="drugSelector">${CONTROLLED_IDS.map(k=>`<option value="${k}" ${k===id?'selected':''}>${drugName(k)}</option>`).join('')}</select></div><p class="mini">${d.pack} · Folio correlativo actual: ${game.folios[id]}.</p><hr><div class="book-scroll"><table class="data-table"><thead><tr><th>Fecha</th><th>Folio</th><th>Recetas</th><th>Egresos</th><th>Ingresos</th><th>Cantidad</th></tr></thead><tbody>${game.ledger.filter(x=>x.drug===id).map(x=>`<tr><td>${dateOf(x.originalDay)}${x.rectification?' *':''}</td><td>${x.folio}</td><td>${x.recipes}</td><td>${x.egress}</td><td>${x.ingress}</td><td>${x.balance}</td></tr>`).join('')||'<tr><td colspan="6">Sin asientos.</td></tr>'}</tbody></table></div><p class="mini">* Entrada de rectificación con respaldo y sin eliminación del historial.</p></div><div class="dark-card"><h2>CONCILIACIÓN</h2><div class="money-line"><span>Stock digital</span><b>${game.stock[id]} cajas</b></div><div class="money-line"><span>Saldo en libro</span><b>${game.bookStock[id]} cajas</b></div><div class="money-line"><span>Diferencia</span><b class="${game.stock[id]===game.bookStock[id]?'good':'danger'}">${game.stock[id]-game.bookStock[id]}</b></div><hr><h3>Movimientos pendientes</h3><p>${game.dispatches.filter(x=>!x.posted&&x.drug===id).length} receta(s) por transcribir</p><p>${game.receipts.filter(x=>!x.posted&&x.drug===id).length} ingreso(s) por transcribir</p><p class="small muted">La transcripción automática se ejecuta desde el cierre de jornada. El libro se mantiene como registro aparte del sistema digital.</p><p class="small">Puedes regularizar despachos históricos como asientos nuevos, sin borrar datos anteriores.</p>${btn('RECTIFICAR ASIENTOS ATRASADOS','post-backlog','cream')}</div></div></section>`}
function closeHtml(){const unpostedD=game.dispatches.filter(x=>x.day===game.day&&!x.posted),unpostedR=game.receipts.filter(x=>x.day===game.day&&!x.posted);return `${stage('stockroom','CIERRE DE JORNADA','Libro de control · Movimientos del día')}<section class="content"><div class="content-grid"><div class="paper"><h2>DESPACHOS DE HOY</h2><p>Recetas dispensadas: <b>${unpostedD.filter(x=>!x.merma).length}</b></p><p>Cajas despachadas pendientes: <b>${unpostedD.reduce((a,b)=>a+b.qty,0)}</b></p><hr>${Object.keys(DRUGS).map(id=>{let ar=unpostedD.filter(x=>x.drug===id&&!x.merma);return ar.length?`<p><b>${drugName(id)}:</b> folio ${ar[0].folio}${ar.length>1?'–'+ar[ar.length-1].folio:''} · ${ar.length} receta(s) · ${ar.reduce((a,b)=>a+b.qty,0)} caja(s)</p>`:''}).join('')||(unpostedD.some(x=>x.merma)?'':'<p>No hay recetas pendientes de hoy.</p>')}${unpostedD.filter(x=>x.merma).map(m=>`<p class="fine"><b>MERMA POR GOTERA:</b> ${escapeText(drugName(m.drug))} · ${m.qty} caja(s) mojada(s). Se anota como egreso en el libro.</p>`).join('')}${btn('REGISTRAR DESPACHOS EN LIBRO','post-dispatch','green',unpostedD.length?'':'disabled')}</div><div class="paper"><h2>INGRESOS DE HOY</h2><p>Recepciones pendientes: <b>${unpostedR.length}</b></p><p>Cajas recibidas pendientes: <b>${unpostedR.reduce((a,b)=>a+b.qty,0)}</b></p><hr>${unpostedR.map(r=>`<p>${drugName(r.drug)}: +${r.qty} caja(s), guía ${r.ref}</p>`).join('')||'<p>No hay ingresos pendientes de hoy.</p>'}${btn('REGISTRAR INGRESOS EN LIBRO','post-receipt','cream',unpostedR.length?'':'disabled')}</div></div><div class="content-grid" style="margin-top:14px"><div class="dark-card"><h3>ESTADO DE LA JORNADA</h3><p>Observaciones SEREMI: ${game.inspectionDone?1:0}</p><p>Multas de hoy: <b class="fine">${pesos(game.finesToday)}</b></p><p class="small">Los folios se numeran por presentación y no se reinician al día siguiente.</p></div><div class="dark-card"><h3>REGISTROS</h3><p>${game.ledger.length} asiento(s) acumulado(s).</p><p>${game.dispatches.filter(x=>!x.posted).length+game.receipts.filter(x=>!x.posted).length} movimientos totales por regularizar.</p><div class="small muted">${game.tutorial?'Registra los despachos para completar este turno de práctica.':'Puedes cerrar aunque olvides el libro; una fiscalización posterior podrá descubrir la omisión.'}</div>${game.dispatches.filter(x=>!x.posted).length+game.receipts.filter(x=>!x.posted).length>0?`<div class="notice warn" role="status"><b>REGISTROS PENDIENTES</b><p>Antes de salir, transcribe los movimientos de hoy o rectifica los atrasados. Cerrar sin registrarlos podría generar una observación posterior.</p></div>`:''}${btn('REGULARIZAR REGISTROS ATRASADOS','post-backlog','cream')}</div></div></section>${actionbar([['▤ REVISAR LIBRO','book','cream'],[game.tutorial?'TERMINAR PRÁCTICA':'COBRAR SUELDO Y REGRESAR A CASA →','go-home','green']])}`}
function schoolClothHtml(){
 if(game.day!==8)return '';
 const choice=game.schoolClothChoice;
 const cloth=availableSchoolCloth();
 const dirty=!cloth&&game.gifts.some(gift=>!gift.used&&gift.item===DIRTY_CLOTH);
 const note=dirty?'Puedes lavar la tela sucia desde Regalos.':'Puedes usar la tela de Don Invictus si tienes una limpia.';
 return `<section class="paper school-cloth"><div><h2>Trabajo de Charlitos</h2>${choice
  ? `<p role="status">${choice==='bought'?'Compraste la tela para Charlitos por $10.000.':'Charlitos se llevó la tela de Don Invictus para su trabajo.'}</p>`
  : `<p>En el colegio le pidieron una tela para su trabajo. En la tienda cuesta <b>${pesos(SCHOOL_CLOTH_PRICE)}</b>.</p>
    ${cloth?'':`<p class="small">${note}</p>`}
    <div class="btn-row">${btn('Comprar tela','buy-school-cloth','cream',game.cash<SCHOOL_CLOTH_PRICE?'disabled title="Necesitas $10.000"':'')}${btn('Usar tela de "Don Invictus"','use-school-cloth','green',cloth?'':'disabled')}</div>`}</div>${cloth&&!choice?giftSprite(cloth):''}</section>`;
}
function homeHtml(){
 const crisis=game.currentHealthEvent==='crisis';
 const hospitalized=['hospitalizado','ingresó al hospital'].includes(game.currentHealthEvent);
 const hospitalDay=(game.dayHospitalCost||0)>0;
 const status=game.carlitosHealth||'estable';
 const mood=game.moodCarlitos>=75?'contento':game.moodCarlitos>=50?'tranquilo':game.moodCarlitos>=25?'desanimado':'muy decaído';
 return `${stage('home','HOGAR · ECONOMÍA FAMILIAR','21:30 · Regreso al hogar')}<section class="content"><div class="salary-grid"><div class="paper"><h2>LIQUIDACIÓN DEL DÍA</h2><div class="money-line pos"><span>Sueldo QF${unlocked('mercafarma')?' (base)':''}</span><strong>+${pesos(baseWage())}</strong></div>${(game.dayCommissionPaid||0)>0?`<div class="money-line pos"><span>Comisión por despachos</span><strong>+${pesos(game.dayCommissionPaid)}</strong></div>`:''}${game.dayBonus>0?`<div class="money-line pos"><span>Bono por libro al día</span><strong>+${pesos(game.dayBonus)}</strong></div>`:''}<div class="money-line neg"><span>Multas SEREMI</span><strong>−${pesos(game.finesToday)}</strong></div><div class="money-line neg"><span>Alimentación</span><strong>−$12.000</strong></div><div class="money-line neg"><span>Tratamiento Charlitos</span><strong>−${pesos(game.dayTreatmentCost??3000)}</strong></div>${game.couponUsedOnDay?`<div class="money-line pos"><span>Cupón aplicado</span><strong>${game.couponUsedOnDay.pct}%</strong></div>`:''}${(game.dayPurchases||0)>0?`<div class="money-line neg"><span>Reposición de medicamentos</span><strong>−${pesos(game.dayPurchases)}</strong></div>`:''}${(game.dayBills||[]).map(b=>`<div class="money-line neg"><span>${escapeText(b[0])}</span><strong>−${pesos(b[1])}</strong></div>`).join('')}${(game.dayInterest||0)>0?`<div class="money-line neg"><span>Intereses de la deuda (3 %)</span><strong>+${pesos(game.dayInterest)} a la deuda</strong></div>`:''}${game.dayInsFee>0?`<div class="money-line neg"><span>Cuota semanal de ${insuranceDueNames().join(' y ')}</span><strong>−${pesos(game.dayInsFee)}</strong></div>`:''}${crisis?'<div class="money-line neg"><span>Consulta extraordinaria</span><strong>−$25.000</strong></div>':''}${hospitalDay?`<div class="money-line neg"><span>Hospitalización (día ${game.hospital?.days||1})</span><strong>−${pesos(game.dayHospitalCost)}</strong></div>`:''}${game.day%20===0?'<div class="money-line neg"><span>Arriendo (25% sueldo mensual)</span><strong>−$200.000</strong></div>':''}<hr><div class="money-total"><span>GASTOS POR PAGAR</span><span>${pesos(game.dayExpenses)}</span></div><p class="mini">Sueldo diario ${unlocked('mercafarma')?pesos(baseWage())+' + comisión por despacho':'$40.000'} · 20 jornadas al mes · arriendo mensual $200.000.</p></div>
 <div class="dark-card family-diary"><h2>DIARIO DE CHARLITOS · 8 AÑOS</h2><div class="family-status ${hospitalized?'family-status-alert':''}"><span class="family-pulse">♥</span><div><span class="family-status-label">ESTADO DE SALUD</span><strong>${escapeText(status.toUpperCase())}</strong></div></div>${moodBar('Ánimo de Charlitos',game.moodCarlitos,'carlitos')}<p class="small">Hoy se siente <b>${escapeText(mood)}</b>.</p><div class="family-day-story"><b>${hospitalized?'NOTICIAS DEL HOSPITAL':game.currentHealthEvent==='de alta'?'DE REGRESO EN CASA':crisis||game.currentHealthEvent==='molestias'?'UN DÍA DE DESCANSO':'ASÍ LE FUE HOY EN EL COLEGIO'}</b><p>${escapeText(game.dayStory||storyForDay(game.day,game.currentHealthEvent||'estable'))}</p></div>${game.lastFamilyGift?`<p class="small family-gift-note">${escapeText(game.lastFamilyGift)}</p>`:''}${hospitalized?`<p class="small family-hospital-note">${game.currentHealthEvent==='ingresó al hospital'?'Inicia hospitalización mañana: $10.000 por jornada.':`Jornadas hospitalizado: ${game.hospital?.days||0}. Costo de hoy: ${pesos(game.dayHospitalCost||0)}.`}</p>`:''}<div class="money-line"><span>Dinero disponible</span><strong>${pesos(game.cash)}</strong></div><div class="money-line"><span>Deudas acumuladas</span><strong>${pesos(game.debt)}</strong></div>${game.debt>0?`<div class="money-line ${game.cash-game.debt<0?'neg':''}"><span>Saldo (línea de crédito)</span><strong>${pesos(game.cash-game.debt)}</strong></div>`:''}<div class="family-quote">«${hospitalized?'Lo importante es que estemos juntos. Mañana volvemos a acompañarlo.':'Hoy hubo cosas difíciles, pero también nos reímos un rato.'}» — Tu pareja</div>${moodBar('Ánimo del QF',game.moodQf,'qf')}${(game.moodQf<=25||game.moodCarlitos<=25)&&!game.tutorial?`<p class="small bad mood-danger">⚠ ${game.moodQf<=25&&game.moodCarlitos<=25?'Tu ánimo y el de Charlitos están en peligro':game.moodQf<=25?'Tu ánimo está en peligro':'El ánimo de Charlitos está en peligro'}: si llega a 0, se acaba la partida. Descansa, cuida las cuentas y regala dulces.</p>`:''}<div class="ledger-row"><b>Regalos disponibles:</b> ${(game.gifts||[]).filter(g=>!g.used).length}</div>${(game.gifts||[]).some(g=>!g.used&&canGiftCarlitos(g))?`<p class="small good">Tienes dulces para Charlitos. Abre REGALOS y presiona «REGALAR A CHARLITOS».</p>`:''}</div></div>${insuranceNoticeHtml()}${moneyNoticeHtml()}${schoolClothHtml()}${game.day===ONCE_DAY&&game.neighborsOnce?.choice==='home'?'<div class="notice ok"><h3>LA ONCE DE LOS VECINOS</h3><p>Charlitos prueba una sopaipilla y decide que va primera en su ranking del barrio. «Es que todavía está calentita. Mañana vemos si sigue primera».</p></div>':''}${game.daySummary?`<div class="notice ${game.daySummary.paid?'ok':'warn'}">${game.daySummary.paid?'Gastos pagados. La familia puede descansar.':'Gastos pendientes registrados como deuda familiar.'} · Saldo: ${pesos(game.cash)}. ${game.daySummary.treatmentCovered===false?'El tratamiento de Charlitos sigue pendiente.':''}</div>`:''}${game.day===30&&game.daySummary?`<div class="notice ok"><h2>HITO: 30 JORNADAS COMPLETADAS</h2><p>Dinero: ${pesos(game.cash)} · Deuda: ${pesos(game.debt)} · Infracciones: ${game.infractions} · Regalos: ${(game.gifts||[]).length}.</p></div>`:''}</section>${game.daySummary?actionbar([['DESCANSAR · SIGUIENTE DÍA','next-day','green'],...(game.debt>0&&game.cash>0?[['ABONAR DEUDA','repay-debt','cream']]:[]),...(securityAvailable()?[['SEGURIDAD','security','cream']]:[]),...repairButton(),...(unlocked('shop')?[[shopLabel(),'shop','blue']]:[]),['RESUMEN DE JORNADA','day-summary','cream'],['REVISAR HISTORIAL','history','dark']]):actionbar([['✓ PAGAR GASTOS','pay-expenses','green'],['POSPONER Y GENERAR DEUDA','defer-expenses','amber'],...(game.debt>0&&game.cash>0?[['ABONAR DEUDA','repay-debt','cream']]:[]),...(securityAvailable()?[['SEGURIDAD','security','cream']]:[]),...repairButton(),...(unlocked('shop')?[[shopLabel(),'shop','blue']]:[]),['RESUMEN DE JORNADA','day-summary','cream'],['REVISAR MENSAJES','history','dark']])}`;
}

function moodEndingHtml(reason){
 const family=reason==='animo-carlitos';
 const title=family?'LA FAMILIA PRIMERO':'CERRADO HASTA NUEVO AVISO';
 const text=family
  ?['Entre turnos largos, cuentas por pagar y noches sin verlo, Charlitos dejó de preguntar a qué hora llegabas. En casa se nota: todos están cansados y tristes.','Una noche, mirando el dibujo de los tres que Charlitos dejó pegado en el refrigerador, tomas la decisión: la familia viene primero.','Cierras la farmacia, entregas las llaves y empiezas a buscar otro trabajo, con horarios que te permitan llegar a tiempo a cenar.']
  :['Las multas, los errores y las noches sin descanso te fueron apagando. Una mañana llegas a la farmacia, te quedas un rato frente a la reja y no tienes fuerzas para levantarla.','Te sientas en el mostrador y piensas en todo lo que salió mal. Ese día decides cerrar: pegas un papel en la puerta que dice «Cerrado hasta nuevo aviso» y te vas a casa.','La farmacia no vuelve a abrir. Quizás algún día, con calma, empiezas de nuevo.'];
 const lesson=family?'Ningún sueldo compensa llegar a casa cuando ya nadie te espera despierto.':'Cuidar a las personas también incluye cuidarse uno mismo.';
 return `<section class="content ending-credits"><figure class="ending-pic"><img src="${assetUrl(family?'assets/endings/familia-primero.webp':'assets/endings/cierre-voluntario.webp')}" alt="${family?'La familia reunida en la mesa: Charlitos muestra un dibujo de los tres y las llaves de la farmacia quedan sobre el mantel':'La farmacia con la cortina metálica baja y un cartel que dice Cerrado hasta nuevo aviso, mientras el químico se aleja por la calle al atardecer'}"></figure><div class="paper center"><h2>${title}</h2>${text.map(x=>`<p>${escapeText(x)}</p>`).join('')}<p>${lesson}</p><p><b>FIN DE LA PARTIDA</b></p>${endingStats()}${family?'':`<p class="mini">${HELPLINE_TEXT}</p>`}<p class="mini">Situación ficticia con fines narrativos.</p></div></section>${actionbar([['NUEVA PARTIDA','new','green'],['MENÚ PRINCIPAL','menu','dark']])}`;
}
function runSummaryHtml(){
 const g=game,errs=(g.errors||[]).length,graves=(g.errors||[]).filter(e=>e.level==='grave').length;
 const row=(a,b)=>`<div class="money-line"><span>${a}</span><strong>${b}</strong></div>`;
 return `<section class="content run-summary"><div class="paper"><h2>RESUMEN DE LA PARTIDA</h2>${row('Jornadas jugadas',g.day)}${row('Atenciones correctas',g.successfulAttentions||0)}${row('Errores profesionales',`${errs} (${graves} graves)`)}${row('Faltas e infracciones',g.infractions||0)}${row('Denuncias correctas',g.correctReports||0)}${row('Robos sufridos',g.robberyCount||0)}${row('Regalos recibidos',(g.gifts||[]).length)}${row('Dinero final',pesos(g.cash))}${row('Deuda pendiente',pesos(g.debt||0))}${row('Saldo final',pesos((g.cash||0)-(g.debt||0)))}${row('Ánimo QF / Charlitos',`${Math.round(g.moodQf)} / ${Math.round(g.moodCarlitos)}`)}</div></section>`;
}
function gameOverHtml(){const h=gameOverHtmlBase(),i=h.lastIndexOf('<div class="actionbar">');return i<0||game.tutorial?h:h.slice(0,i)+runSummaryHtml()+h.slice(i)}
function jorgeEndingHtml(){return `<section class="content ending-credits"><figure class="ending-pic"><img src="${assetUrl('assets/endings/clausura-seremi.webp')}" alt="La puerta de la farmacia con los sellos de clausura"></figure><div class="paper center"><img class="jorge-ending-portrait" src="${assetUrl('assets/patients/jorge.webp')}" alt="Jorge Cienfuegos Silva" draggable="false"><div class="dlg-bubble jorge-line">«${JORGE_FAKE_LINE}»</div><h2>CLAUSURA POR RECETA FALSA</h2><p>Jorge Cienfuegos Silva, presidente del Liceo de Químicos Farmacéuticos y Bioquímicos de Chile, nunca fue un paciente más: venía a comprobar cómo se despachan las recetas.</p><p>La receta era falsa y tú la despachaste. Él tiene la autoridad para clausurar la farmacia, y lo hace ahí mismo.</p><p>Revisar al prescriptor en el SIS antes de despachar era tu trabajo.</p><p><b>FIN</b></p>${endingStats()}<p class="mini">Personaje y situación ficticios con fines narrativos; no representan un resultado administrativo en Chile.</p></div></section>${actionbar([['NUEVA PARTIDA','new','green'],['MENÚ PRINCIPAL','menu','dark']])}`}
function gameOverHtmlBase(){if(game.gameOverReason==='clausura-jorge')return jorgeEndingHtml();if(game.gameOverReason==='day-seven-false-prescription')return daySevenEndingHtml();if(game.gameOverReason==='tragedia')return tragedyEndingHtml();if(game.gameOverReason==='clausura-stock')return stockClosureHtml();if(game.gameOverReason==='quiebra')return bankruptcyHtml();if(game.gameOverReason==='animo-carlitos'||game.gameOverReason==='animo-qf')return moodEndingHtml(game.gameOverReason);return `${stage('inspection','FIN DE LA PARTIDA · LA ÚLTIMA DISPENSACIÓN','Final secreto')}<section class="content"><div class="paper center"><h2>INVESTIGACIÓN Y CONDENA</h2><p>El cliente encubierto se identificó como fiscalizador tras la dispensación clandestina.</p><p>La investigación posterior termina en una condena de prisión para el protagonista.</p><p><b>FIN</b></p><p class="mini">La situación es un recurso narrativo ficticio; no representa un resultado judicial automático en Chile.</p></div></section>${actionbar([['NUEVA PARTIDA','new','green'],['MENÚ PRINCIPAL','menu','dark']])}`}
// ===== Manual práctico (1.9.222) =====
const MANUAL_TABS=['INICIO','RECETAS','CÉDULAS','DECISIONES','MEDICAMENTOS','INVENTARIO','SEREMI','SIS','ECONOMÍA','CONTROLES','SOBRE LOS DATOS'];
// Botón de muestra: se ve igual que el del juego pero no hace nada.
function mb(label,cls='dark'){return `<span class="btn ${cls} mbtn" aria-hidden="true">${label}</span>`}
function mbs(...items){return `<div class="mbtns">${items.join('')}</div>`}
function mimg(src,alt,cls=''){return `<img class="msprite ${cls}" src="${assetUrl(src)}" alt="${escapeText(alt)}" loading="lazy">`}
function mspeech(text){return `<div class="mspeech">«${escapeText(text)}»</div>`}
function mcase({img='',title,see,doIt,btns='',tone=''}){return `<div class="mcase ${tone}">${img?`<div class="mcase-img">${img}</div>`:''}<div class="mcase-body"><h4>${title}</h4>${see?`<p><b>Qué ves:</b> ${see}</p>`:''}<p><b>Qué haces:</b> ${doIt}</p>${btns?mbs(...[].concat(btns)):''}</div></div>`}
function mfig(html,caption,hl=''){return `<figure class="mfig ${hl}"><div class="manual-doc">${html}</div><figcaption>${caption}</figcaption></figure>`}
function mtip(html,kind='tip'){return `<div class="mnote ${kind}">${html}</div>`}
// Pacientes de ejemplo generados con las mismas funciones del juego (una sola vez por sesión, sin tocar la partida).
function manualSamples(){
 if(ui.manualSamples)return ui.manualSamples;
 const u=game.usedCatalogIds?[...game.usedCatalogIds]:game.usedCatalogIds,r=game.priorRxUses?[...game.priorRxUses]:game.priorRxUses,out={};
 for(const [k,n] of [['correct',3],['typo',5],['expired',7],['wrongtype',9],['check',11],['idExpired',13],['electronic',15],['lookHair',17],['different',19]]){
  try{const p=makePatient(k,n);p.gaveId=true;p.done=false;out[k]=p}catch(e){out[k]=null}
 }
 try{if(out.check)out.regError={...out.check,rxReg:wrongRegistry(out.check.drug)}}catch(e){out.regError=null}
 game.usedCatalogIds=u;game.priorRxUses=r;ui.manualSamples=out;return out;
}
function mSafe(fn){try{return fn()}catch(e){return ''}}
function mRx(p){return p?mSafe(()=>prescriptionHtml(p)):''}
function mId(p){return p?mSafe(()=>idHtml(p)):''}
function manualTabHtml(tab){
 // Dibujar los documentos de ejemplo asigna rostros (assignPatientModel) y marca ids como usados: se restaura al terminar.
 const u=game?.usedCatalogIds?[...game.usedCatalogIds]:game?.usedCatalogIds,r=game?.priorRxUses?[...game.priorRxUses]:game?.priorRxUses;
 try{return manualTabInner(MANUAL_TABS.includes(tab)?tab:'INICIO')}finally{if(game){game.usedCatalogIds=u;game.priorRxUses=r}}
}
function manualTabInner(tab){
 const S=manualSamples();const day=Number(game?.day)||1;
 const today=mSafe(()=>dateOf(day))||'hoy';
 const tabs={
 INICIO:()=>{
  const ok=S.correct,ty=S.typo;
  return `<h3>Tu turno, paso a paso</h3><p class="mini">${NOTICE_MEDS}</p>
  <ol class="msteps">
   <li><b>Escucha al paciente.</b> La burbuja de arriba dice a qué viene. Cuando algo anda mal, a veces suelta una pista (en algunos de los casos con problema): ${mspeech('El doctor la escribió corriendo y no la alcancé a revisar.')}Pero no todos avisan: decide siempre por lo que ves en los documentos, no por lo que dice el paciente. Después de tu decisión, la burbuja cambia a su reacción.</li>
   <li><b>Mira la receta.</b> Puedes arrastrarla por el escritorio, hacer doble clic sobre ella o tocar ${mb('Ampliar y comparar','cream')} para abrir la inspección.</li>
   <li><b>Pide la cédula.</b> ${mb('Solicitar cédula','cream')} A veces el paciente no trae ninguna: en ese caso se devuelve la receta, sin llamar a la policía.</li>
   <li><b>Compara.</b> Nombre, RUT, fechas, prescriptor y tipo de receta. En la pantalla de inspección tienes herramientas de ayuda: ${mbs(mb('COMPARAR DOCUMENTOS','cream'),mb('▦ CALENDARIO','cream'),mb('▧ VERIFICAR IDENTIDAD','blue'),mb('☎ LLAMAR AL MÉDICO','blue'),mb('▣ ABRIR REGISTRO SIS','green'))}</li>
   <li><b>Decide.</b> Tres caminos: ${mbs(mb('✓ DISPENSAR','green'),mb('↶ DEVOLVER','amber'),mb('⚠ NOTIFICAR O RETENER','red'))}<ul><li><b>Dispensar</b> solo si todo coincide.</li><li><b>Devolver</b> si hay un error corregible (eliges el motivo de la lista).</li><li><b>Notificar</b> si hay indicios de delito o falsificación (soborno, carnet falso, receta falsa, ejercicio ilegal).</li></ul></li>
   <li><b>Siguiente.</b> ${mb('SIGUIENTE CLIENTE →','green')} Al terminar la fila pasas a cierre de jornada: libro de control, gastos y descanso.</li>
  </ol>
  <h3>Caso resuelto 1 · Todo en regla</h3>
  <div class="mdocs">${mfig(mRx(ok),'Receta','hl-rut')}${mfig(mId(ok),'Cédula','')}</div>
  ${ok?mcase({title:'Cómo se ve un caso correcto',see:`El nombre <b>${escapeText(rxPatientName(ok))}</b> es el mismo en la receta y en la cédula, el RUT <b>${mSafe(()=>prescriptionPatientId(ok))}</b> coincide con el RUN de la cédula, la cédula está vigente y el prescriptor está bien identificado.`,doIt:'despachar. Si dudas, revisa una vez más el RUT: es el error más común.',btns:mb('✓ DISPENSAR','green'),tone:'ok'}):''}
  <h3>Caso resuelto 2 · RUT con un dígito errado</h3>
  <div class="mdocs">${mfig(mRx(ty),'Receta','hl-rut')}${mfig(mId(ty),'Cédula','')}</div>
  ${ty?mcase({title:'Cuando los números no calzan',see:`La receta dice RUT <b>${mSafe(()=>prescriptionPatientId(ty))}</b> y la cédula dice <b>${escapeText(ty.rut)}</b>. Con uno o dos dígitos distintos basta para devolver.`,doIt:'tocar «Devolver» y elegir el motivo <i>RUT, DNI o datos de identificación no coinciden</i>, luego «Confirmar». No es delito: es un error de escritura.',btns:[mb('↶ DEVOLVER','amber'),mb('Confirmar','green')],tone:'warn'}):''}
  <h3>Caso resuelto 3 · Casi ningún número calza</h3>
  <div class="mdocs">${mfig(mRx(S.different),'Receta','hl-rut')}${mfig(mId(S.different),'Cédula','')}</div>
  ${S.different?mcase({title:'Cuando es más que un error de tipeo',see:`La receta dice RUT <b>${mSafe(()=>prescriptionPatientId(S.different))}</b> y la cédula dice <b>${escapeText(S.different.rut)}</b>: son <b>${mSafe(()=>rutDigitDiffs(S.different))} dígitos distintos</b>.`,doIt:'con <b>1 o 2 dígitos</b> distintos es un error de escritura: devolver. Con <b>3 o más</b> (o un RUT completamente distinto) es como si te quisieran engañar: puedes devolver, o bien notificar como receta falsa en «Notificar o retener» → Avisar a SEREMI.',btns:[mb('↶ DEVOLVER','amber'),mb('⚠ NOTIFICAR O RETENER','red')],tone:'bad'}):''}
  <h3>Mapa de botones del mesón y la inspección</h3>
  <table class="data-table mtable"><thead><tr><th>Botón</th><th>Qué hace</th></tr></thead><tbody>
   <tr><td>${mb('Ampliar y comparar','cream')}</td><td>Abre la inspección: receta y cédula lado a lado, con zoom.</td></tr>
   <tr><td>${mb('Solicitar cédula','cream')}</td><td>Pide el documento de identidad. Sin él no puedes comparar ni verificar la huella.</td></tr>
   <tr><td>${mb('− ZOOM','dark')} ${mb('+ ZOOM','dark')}</td><td>Acerca o aleja los documentos para leer RUT y fechas pequeñas.</td></tr>
   <tr><td>${mb('▦ CALENDARIO','cream')}</td><td>Muestra el día de hoy para comparar con emisión y vencimiento.</td></tr>
   <tr><td>${mb('▧ VERIFICAR IDENTIDAD','blue')}</td><td>Lector de huella: dice si la persona corresponde a la cédula.</td></tr>
   <tr><td>${mb('☎ LLAMAR AL MÉDICO','blue')}</td><td>Intenta confirmar la receta con el prescriptor (un intento por atención).</td></tr>
   <tr><td>${mb('▣ ABRIR REGISTRO SIS','green')}</td><td>Consulta si el prescriptor está inscrito (disponible desde el día ${SIS_UNLOCK_DAY}).</td></tr>
   <tr><td>${mb('VALIDAR CÓDIGO','blue')}</td><td>Valida una receta electrónica.</td></tr>
   <tr><td>${mb('✓ DISPENSAR','green')}</td><td>Entrega el medicamento y descuenta stock.</td></tr>
   <tr><td>${mb('↶ DEVOLVER','amber')}</td><td>Devuelve la receta y registra el motivo.</td></tr>
   <tr><td>${mb('⚠ NOTIFICAR O RETENER','red')}</td><td>Avisar a policía o SEREMI, o retener sin notificar.</td></tr>
   <tr><td>${mb('← VOLVER AL MESÓN','cream')}</td><td>Sale de la inspección sin decidir (también con ESC).</td></tr>
  </tbody></table>`;
 },
 RECETAS:()=>{
  const ex=S.wrongtype,ch=S.check,ee=S.electronic,xp=S.expired;
  return `<h3>Los tres tipos de receta</h3>
  <p>El tipo que corresponde depende del medicamento (míralo en el catálogo). Si la receta presentada no es del tipo exigido, se devuelve.</p>
  <div class="mdocs">${mfig(mRx(S.correct),'<b>Receta blanca</b> · simple o retenida. Para la mayoría de los medicamentos.','')}${mfig(mRx(ch),'<b>Receta cheque</b> · exigida para ciertos medicamentos controlados (ej. metilfenidato). Valida todos los campos, la firma y que su Nº de Registro coincida con el del catálogo del manual.','')}${mfig(mRx(ee),'<b>Receta electrónica</b> · se valida con el botón de abajo.','')}</div>
  ${mbs(mb('VALIDAR CÓDIGO','blue'))}
  <h3>Vigencia: cuándo vence una receta</h3>
  <p>Regla del juego: la vigencia se cuenta en <b>meses de calendario</b> desde la fecha de emisión. Una receta emitida el 20/10 sirve hasta el 20/11 inclusive; desde el 21/11 está vencida.</p>
  <table class="data-table mtable"><thead><tr><th>Receta de…</th><th>Vigencia</th></tr></thead><tbody>
   <tr><td>Medicamento controlado (retenido con libro especial)</td><td><b>1 mes</b></td></tr>
   <tr><td>Medicamento de receta cheque</td><td><b>1 mes</b></td></tr>
   <tr><td>Retenidos sin libro: antibióticos, corticoides, antifúngicos y antiparasitarios</td><td><b>1 mes</b></td></tr>
   <tr><td>Todas las demás recetas simples</td><td><b>6 meses</b></td></tr>
  </tbody></table>
  <p>La receta <b>electrónica</b> es un formato, no un tipo aparte: puede ser a la vez de cheque o controlada, pero solo si el medicamento ya es de cheque o controlado: una receta normal no puede ser «electrónica cheque» (la etiqueta del documento lo dice, por ejemplo «RECETA ELECTRÓNICA · CHEQUE»). Vale igual que la física, y vence con las mismas reglas. Si validas el código de una electrónica vencida, el verificador lo rechaza con el aviso <b>«Receta vencida»</b>: <u>no es falsificación</u>, se devuelve con el motivo «Receta vencida».</p>
  <h3>Qué revisar siempre</h3>
  <ul class="mcheck"><li><b>Paciente:</b> el nombre debe ser el mismo que en la cédula (incluye los dos apellidos).</li><li><b>RUT:</b> comparar dígito por dígito con la cédula.</li><li><b>Fecha de emisión:</b> que no sea futura ni esté vencida (usa ${mb('▦ CALENDARIO','cream')} y revisa la tabla de vigencia).</li><li><b>Prescriptor:</b> nombre, RUT y título. Un tecnólogo médico o un podólogo <b>no son médicos</b>.</li><li><b>Tipo documental:</b> ¿es el que exige el medicamento?</li></ul>
  <h3>Errores típicos, uno por uno</h3>
  ${mcase({img:mimg('assets/cast600/cast_700_stage.webp','Paciente'),title:'1 · RUT con dígitos distintos',see:'La receta y la cédula muestran RUT que no son iguales.',doIt:'con 1 o 2 dígitos distintos, devolver con el motivo «RUT, DNI o datos de identificación no coinciden». Con 3 o más dígitos distintos (o un RUT completamente distinto) es un intento de engaño: devolver o avisar a SEREMI como receta falsa.',btns:[mb('↶ DEVOLVER','amber')],tone:'warn'})}
  ${xp?`<div class="mdocs">${mfig(mRx(xp),`Fecha de emisión: <b>${escapeText(xp.rxDate)}</b> · hoy: <b>${escapeText(today)}</b>`,'')}</div>`:''}
  ${mcase({img:mimg('assets/cast600/cast_701_stage.webp','Paciente'),title:'2 · Receta vencida',see:'La fecha de emisión quedó fuera de la vigencia: más de 1 mes en controlados, cheque y retenidos sin libro (antibióticos, corticoides, etc.), o más de 6 meses en las demás simples. Si es electrónica, «Validar código» responde «Receta vencida».',doIt:'devolver con el motivo «Receta vencida». También hay un motivo para fechas futuras o inválidas.',btns:[mb('↶ DEVOLVER','amber')],tone:'warn'})}
  ${ex?`<div class="mdocs">${mfig(mRx(ex),`El medicamento es <b>${escapeText(mSafe(()=>drugName(ex.drug)))}</b> y la receta es blanca`,'')}</div>`:''}
  ${mcase({img:mimg('assets/cast600/cast_702_stage.webp','Paciente'),title:'3 · Receta blanca para un medicamento de cheque',see:'El medicamento exige receta cheque, pero te traen una receta común.',doIt:'devolver con el motivo «El medicamento exige receta cheque…». En el evento especial, la primera denuncia confirmada solo lleva advertencia y el paciente puede volver con la receta correcta.',btns:[mb('↶ DEVOLVER','amber')],tone:'warn'})}
  ${S.regError?`<div class="mdocs">${mfig(mRx(S.regError),`La receta dice <b>${escapeText(S.regError.rxReg)}</b>; en el catálogo, ${escapeText(mSafe(()=>drugName(S.regError.drug)))} es <b>${escapeText(DRUGS[S.regError.drug].reg)}</b>`,'')}</div>`:''}
  ${mcase({img:mimg('assets/cast600/cast_706_stage.webp','Paciente'),title:'4 · Receta cheque con Número de Registro errado',see:'El «Nº de Registro» impreso en la receta cheque no es el que figura para ese medicamento en la pestaña MEDICAMENTOS del manual (grupo «Control legal · Receta cheque»).',doIt:'<b>no despachar</b>. Devolver con el motivo «El Número de Registro del medicamento no coincide…». El paciente <b>siempre vuelve al día siguiente</b> con la receta corregida por el médico.',btns:[mb('↶ DEVOLVER','amber')],tone:'warn'})}
  ${mcase({img:mimg('assets/cast600/cast_703_stage.webp','Paciente'),title:'5 · Receta electrónica ya despachada',see:`Al validar, aparece ${mb('▣ RECETA DESPACHADA','red')}: el folio ya se usó.`,doIt:'elegir qué hacer con la copia: devolverla (el paciente puede volver con el mismo folio) o destruirla (termina el caso). Si la despachas otra vez, queda como error.',btns:[mb('↶ DEVOLVER RECETA','amber'),mb('✕ DESTRUIR RECETA','red')],tone:'warn'})}
  ${mcase({img:mimg('assets/cast600/cast_704_stage.webp','Paciente'),title:'6 · Paciente extranjero: RUT sin la glosa',see:'El RUT de la receta es igual al número del DNI, pero falta «(EXTRANJERO)».',doIt:'devolver con el motivo «RUT extranjero sin glosa». Para todo paciente no chileno el RUT de la receta debe ser el número del DNI <b>seguido de «(EXTRANJERO)»</b>; vale para recetas simples, retenidas, cheque y electrónicas.',btns:[mb('↶ DEVOLVER','amber')],tone:'warn'})}
  ${mcase({img:mimg('assets/cast600/cast_705_stage.webp','Paciente'),title:'7 · Receta falsificada',see:'Firma que no coincide, prescriptor que no figura en el SIS o código electrónico inválido.',doIt:'avisar a SEREMI; la receta se retiene. Existe la probabilidad de que el verificador detecte un código inválido aunque no haya otras incongruencias.',btns:[mb('⚠ NOTIFICAR O RETENER','red')],tone:'bad'})}
  ${mtip('<b>Regla del juego:</b> receta controlada y libro especial solo para pacientes de 18 años o más. Una validación fallida acredita receta falsa en esta ficción; no es una norma clínica real.','info')}`;
 },
 CÉDULAS:()=>{
  const ok=S.correct,ex=S.idExpired,lh=S.lookHair;
  return `<h3>Cómo leer una cédula</h3>
  <div class="mdocs">${mfig(mId(ok),'Cédula chilena de ejemplo','')}</div>
  <ul class="mcheck"><li><b>Apellidos y nombres:</b> deben ser los de la receta.</li><li><b>RUN:</b> es el RUT que debe repetirse en la receta.</li><li><b>Fecha de emisión y vencimiento:</b> la vigencia es de 7 u 8 años (regla de esta simulación).</li><li><b>Sexo:</b> compáralo con el de la ficha; sin inferir nada por la apariencia.</li><li><b>Foto:</b> debe ser la misma persona que tienes al frente.</li></ul>
  <h3>Estados de vigencia</h3>
  <table class="data-table mtable"><thead><tr><th>Lo que ves</th><th>Qué es</th><th>Qué haces</th></tr></thead><tbody>
   <tr><td>Emisión posterior a hoy</td><td>Sospechosa (fecha inválida)</td><td>${mb('↶ DEVOLVER','amber')} motivo «Fecha de emisión futura o inválida»</td></tr>
   <tr><td>Vence antes de hoy</td><td>Vencida</td><td>${mb('↶ DEVOLVER','amber')} motivo «Cédula o DNI vencido». No es delito: sin policía.</td></tr>
   <tr><td>Vence el mismo día</td><td>Vigente</td><td>Se acepta.</td></tr>
   <tr><td>Sexo distinto al de la ficha</td><td>Dato inconsistente</td><td>${mb('↶ DEVOLVER','amber')} para aclaración.</td></tr>
   <tr><td>No trae cédula (existe la probabilidad de que ocurra en encuentros ordinarios)</td><td>Sin identificación</td><td>${mb('↶ DEVOLVER','amber')} motivo «El paciente no porta cédula». Sin aviso policial.</td></tr>
   <tr><td>Documento evidentemente fabricado</td><td>Falso</td><td>${mb('⚠ NOTIFICAR O RETENER','red')} → policía por carnet falsificado.</td></tr>
  </tbody></table>
  ${ex?`<div class="mdocs">${mfig(mId(ex),`Esta cédula vence el <b>${escapeText(mSafe(()=>fictionalIdDates(ex).expires))}</b>; hoy es <b>${escapeText(today)}</b>.`,'')}</div>`:''}
  <h3>Cédulas de los países del juego</h3>
  <p>Cada país tiene su propio modelo de carnet. Míralos todos, de uno en uno:</p>
  <div class="btn-row">${btn('DNIS ADMISIBLES','dni-open','blue')}</div>
  <p>Con pacientes extranjeros, el campo RUT de la receta debe repetir el número del DNI más «(EXTRANJERO)».</p>
  <h3>Huella: cuando la foto no se parece</h3>
  <p>El peinado, la ropa y los años cambian a las personas. Eso <b>no es fraude</b> si la huella coincide.</p>
  <div class="mtrio"><figure>${mimg('assets/cast600/cast_700_stage.webp','Paciente')}<figcaption>Foto de la cédula</figcaption></figure><figure>${mimg('assets/cast600/cast_740_stage.webp','Mismo paciente con otro peinado y ropa')}<figcaption>Hoy, con otro peinado y ropa</figcaption></figure></div>
  ${mcase({title:'Cómo se usa el lector',see:'Una foto que parece distinta, pero con el RUN y los datos correctos.',doIt:'abrir la inspección, tocar «Verificar identidad» y luego «Colocar dedo · Iniciar».',btns:[mb('▧ VERIFICAR IDENTIDAD','blue'),mb('COLOCAR DEDO · INICIAR','green')],tone:'info'})}
  <div class="mdocs mresults"><div class="fingerprint-mini matched">● HUELLA COINCIDENTE</div><div class="fingerprint-mini unmatched">● HUELLA NO COINCIDENTE</div></div>
  <p><b>Verde:</b> es la persona, aunque se vea distinta: sigue con la revisión normal. <b>Roja:</b> la persona no corresponde a la cédula: el carnet es falso (también si adulteraron la fecha de nacimiento). No se devuelve: abre ⚠ NOTIFICAR O RETENER y elige «Avisar a Policía · Carnet presuntamente falsificado».</p>`;
 },
 DECISIONES:()=>`<h3>Qué botón apretar según lo que encuentres</h3>
  <table class="data-table mtable"><thead><tr><th>Situación</th><th>Decisión</th></tr></thead><tbody>
   <tr><td>Todo coincide y es válido</td><td>${mb('✓ DISPENSAR','green')}</td></tr>
   <tr><td>Error de escritura (RUT con 1 o 2 dígitos distintos, fecha, glosa), cédula vencida, falta cédula, receta vencida, tipo equivocado, menor de edad, sin stock</td><td>${mb('↶ DEVOLVER','amber')} y elige el motivo</td></tr>
   <tr><td>RUT de la receta con 3 o más dígitos distintos al de la cédula (o completamente distinto)</td><td>${mb('↶ DEVOLVER','amber')} <b>o</b> ${mb('⚠ NOTIFICAR O RETENER','red')} → <b>Avisar a SEREMI</b> (intento de engaño)</td></tr>
   <tr><td>Receta falsa, prescriptor que no existe en el SIS</td><td>${mb('⚠ NOTIFICAR O RETENER','red')} → <b>Avisar a SEREMI</b></td></tr>
   <tr><td>Carnet falsificado o huella que no coincide</td><td>${mb('⚠ NOTIFICAR O RETENER','red')} → <b>Avisar a policía · Carnet presuntamente falsificado</b></td></tr>
   <tr><td>Te ofrecen plata por el medicamento</td><td>${mb('RECHAZAR LA OFERTA','green')} o ${mb('⚠ NOTIFICAR','amber')} → <b>Policía por intento de soborno</b> (nunca ${mb('ACEPTAR $50.000','red')})</td></tr>
   <tr><td>Receta firmada por un tecnólogo médico o un podólogo</td><td>${mb('⚠ NOTIFICAR O RETENER','red')} → <b>Policía · Ejercicio ilegal de la profesión médica</b>. Aquí no se puede llamar al médico.</td></tr>
  </tbody></table>
  <h3>Menú «Notificar o retener»</h3>
  <div class="mnotify">
   <div><b>⚖ AVISAR A POLICÍA</b><small>Intento de soborno</small></div>
   <div><b>▣ AVISAR A POLICÍA</b><small>Carnet presuntamente falsificado</small></div>
   <div><b>⚖ AVISAR A POLICÍA</b><small>Ejercicio ilegal de la profesión médica</small></div>
   <div><b>✚ AVISAR A SEREMI</b><small>Receta presuntamente falsificada · se retiene la receta</small></div>
   <div><b>RETENER SIN NOTIFICAR</b><small>Opción de benevolencia · el paciente se retira</small></div>
  </div>
  <h3>Motivos para devolver</h3>
  <div class="mreasons">${(typeof RETURN_REASON_GROUPS!=='undefined'?RETURN_REASON_GROUPS:[]).map(([g,list])=>`<div><b>${escapeText(g)}</b><ul>${list.map(k=>`<li>${escapeText(RETURN_REASONS[k])}</li>`).join('')}</ul></div>`).join('')}</div>
  ${mbs(mb('Confirmar','green'),mb('CANCELAR Y SEGUIR REVISANDO','cream'))}
  ${mtip('<b>Ojo:</b> avisar a la autoridad por algo que no era delito cuenta como error profesional y aumenta la frecuencia de las fiscalizaciones. Cuando dudes entre devolver y notificar, devuelve.','warn')}
  <h3>Después de decidir</h3>
  <p>La burbuja de arriba cambia a lo que dice el paciente: aliviado si lo atendiste, enojado si lo devolviste, asustado o indignado si lo denunciaste. Si el prescriptor era falso, el paciente solo está confundido: la denuncia es contra quien firmó.</p>
  ${mbs(mb('SIGUIENTE CLIENTE →','green'))}`,
 INVENTARIO:()=>`<h3>Recepción física y control</h3>
  <ol class="msteps"><li><b>Abre la caja</b> con un clic.</li><li><b>Compara la guía con los envases</b> uno por uno. ${mimg('assets/cartons/tulab_blank.webp','Caja de medicamento','wide')}</li><li><b>Reporta</b> faltantes, sobrantes, errores de concentración o envases dañados. Solo las unidades aptas y bien documentadas pasan al stock de dispensación.</li><li>Las entregas de rectificación llegan con su propia guía.</li></ol>
  <h3>Libro de control y cierre</h3>
  ${mbs(mb('REGISTRAR INGRESOS EN LIBRO','cream'),mb('REGISTRAR DESPACHOS EN LIBRO','green'),mb('▤ CONSULTAR LIBRO','cream'))}
  <p>Al cierre, usa «Registrar ingresos» y «Registrar despachos» para transcribir automáticamente los movimientos del día. Si hubo movimientos del libro especial y los transcribes todos antes de cerrar la jornada, recibes un <b>bono de $4.000</b>. Ojo: el fiscalizador de SEREMI revisa el Libro; los egresos o ingresos sin transcribir se multan en cada visita, así que dejarlos pendientes sale caro. Hasta la jornada 4 un pajarito te lo recuerda al cerrar; después, nadie.</p>
  ${mbs(mb('REGULARIZAR REGISTROS ATRASADOS','cream'),mb('RECTIFICAR ASIENTOS ATRASADOS','cream'))}
  <p>Los asientos de rectificación se agregan con respaldo, sin borrar el historial.</p>`,
 SEREMI:()=>`<h3>Fiscalizaciones y rectificaciones</h3>
  <div class="mfig" style="max-width:none"><img src="assets/inspection.webp" alt="Fiscalizador de SEREMI Salud" style="width:100%;height:190px;object-fit:cover;object-position:50% 20%;image-rendering:pixelated;border:2px solid #2b2b22"><small>El <b>fiscalizador de SEREMI Salud</b>: llega con su credencial y su carpeta a revisar libros, recetas y registros.</small></div>
  <ul class="mcheck"><li><b>Cuándo vienen:</b> el día 2 con certeza y el día 4 con buena probabilidad. Desde el día 5 existe la probabilidad de una nueva visita, y sube con cada error profesional acumulado.</li><li><b>Primera infracción:</b> una advertencia sin multa. Después, multas ficticias por gravedad y reincidencia, con tope de ${pesos(MAX_INSPECTION_FINE)} por fiscalización, descontadas del sueldo de esa jornada.</li><li><b>Errores ya sancionados</b> cuentan para la frecuencia, pero no se sancionan dos veces.</li></ul>
  <h3>Ejemplo: receta electrónica ya usada</h3>
  <p>Solo el verificador electrónico puede mostrar ${mb('▣ RECETA DESPACHADA','red')} Puedes destruir o devolver la copia presentada; si la despachas otra vez queda registrado como error.</p>
  ${mbs(mb('↶ DEVOLVER RECETA','amber'),mb('✕ DESTRUIR RECETA','red'))}
  <p>Si la devuelves, existe la probabilidad de que el paciente vuelva desde el día siguiente. Destruirla termina el evento de ese folio. Una receta física retenida se archiva al despacharse y no puede reaparecer como «ya usada».</p>
  <h3>Avisos que sí corresponden</h3>
  ${mbs(mb('⚠ NOTIFICAR O RETENER','red'))}
  <p>Receta falsa → SEREMI. Soborno, carnet falso o ejercicio ilegal → policía. Son escenas narrativas, no sanciones legales automáticas. En el evento especial de receta blanca para medicamento de cheque, la primera denuncia confirmada es advertencia y el mismo paciente puede volver con receta corregida; si reincide, el paciente es detenido en la historia y el caso se deriva a la policía. Es una denuncia bien hecha: <b>el juego continúa</b> y no es una sanción para ti.</p>`,
 SIS:()=>`<h3>Registro SIS (ficticio)</h3>
  <p>Disponible desde el día ${SIS_UNLOCK_DAY}. Consulta la inscripción de un prescriptor y muestra una firma de referencia para contrastar con la de la receta.</p>
  ${mbs(mb('▣ ABRIR REGISTRO SIS','green'),mb('⌕ CONSULTAR REGISTRO','blue'))}
  <ol class="msteps"><li>Abre el SIS desde la inspección.</li><li>Consulta al prescriptor que aparece en la receta.</li><li><b>Si no figura</b> en el registro, en el juego la receta se considera falsa y corresponde notificar a SEREMI (es una regla de ficción: en la realidad un registro puede estar incompleto o desactualizado).</li><li><b>Si figura:</b> compara además la firma gráfica con la de la receta.</li></ol>
  <div class="msigs"><figure>${mimg('assets/signatures/sig_00.png','Firma de referencia del SIS','wide')}<figcaption>Firma de referencia (SIS)</figcaption></figure><figure>${mimg('assets/signatures/sig_00_forged.png','Firma de la receta','wide')}<figcaption>Firma de la receta</figcaption></figure></div>
  ${mcase({title:'Firmas que no calzan',see:'La firma de la receta se ve distinta de la de referencia del SIS.',doIt:'es una receta falsificada: avisar a SEREMI.',tone:'bad'})}
  ${mtip('<b>Médicos que no existen:</b> en un día normal hay un 5 % de probabilidad de que llegue una receta de un prescriptor inexistente. Esa tirada convive con los eventos: los días de «Alerta SEREMI» y algunos momentos de la historia suman casos más, así que en la práctica los verás más seguido. Ante la duda, consulta siempre el SIS.')}
  ${mtip('<b>Talonarios robados:</b> cuando la SEREMI publica una alerta con un rango de folios (por ejemplo «Folios no válidos 003450–003499»), una receta cuyo folio cae en ese rango es robada: avisa a SEREMI. <b>Llamar al médico:</b> ☎ tiene un solo intento por atención; contesta el médico (15 %, si está inscrito) o su secretaria (10 %) y, si contestan, reconocen o desconocen la receta. En 3 de cada 4 llamadas nadie contesta, y eso no prueba nada.')}
  ${mtip('<b>Tecnólogos médicos y podólogos:</b> si emiten recetas (o la podóloga indica un antibiótico), el aviso correcto es <b>Policía · Ejercicio ilegal de la profesión médica</b>. No se puede llamar al médico porque no lo son. Si la SEREMI detecta recetas de médicos ficticios dispensadas, advierte la primera vez y desde el segundo caso aplica multa leve.','warn')}`,
 'ECONOMÍA':()=>`<h3>Ánimo del QF y de Charlitos</h3>
  <p>En el hogar ves dos barras de 0 a 100: tu <b>ánimo</b> y el de <b>Charlitos</b>. Equivocarte en la atención, las multas de SEREMI, los robos y la venta clandestina bajan el tuyo. Las crisis de salud, los días en el hospital y las cuentas sin pagar bajan el de Charlitos. Descansar, los días estables, la mejoría de Charlitos y los dulces los suben.</p>
  <p><b>Si cualquiera de los dos llega a 0, la partida termina:</b> si baja el tuyo, decides cerrar la farmacia; si baja el de Charlitos, dejas la farmacia para dedicarte a tu familia. Cuando una barra queda en rojo, la casa te lo avisa.</p>
  <h3>Dinero de la farmacia</h3>
  <p>Cada jornada cobras por lo que dispensas bien y pagas gastos fijos al cerrar. Lo que no alcanzas a pagar queda como <b>deuda</b>, y desde la jornada 7 la deuda crece <b>3 % por cada día</b> que sigue pendiente. Puedes abonar desde la casa con ${mb('ABONAR DEUDA','cream')}.</p>
  <h3>Día de pago: arriendo y cuentas</h3>
  <p>Cada 20 jornadas se paga el arriendo ($200.000) y las cuentas de luz, agua y gas (el monto cambia cada vez). <b>La tarde anterior</b>, la casa te avisa con «MAÑANA ES DÍA DE PAGO» y cuánto serán en total. Si lo necesitas, retira dinero de la caja fuerte antes de cerrar.</p>
  <h3>Robos, alarma y seguro</h3>
  <p>Desde la jornada 9 puede haber un robo de dinero por la noche (nunca de medicamentos). Desde la jornada 8 puedes contratar la protección: dos contratos en ${mb('SEGURO Y ALARMA','cream')}, cada uno con un pago inicial y una cuota cada 7 días. Ninguno baja la probabilidad de que ocurra un robo:</p>
  <ul class="mcheck"><li><b>Alarma:</b> cuando funciona (8 de cada 10 veces) suena y los ladrones huyen sin llevarse nada.</li><li><b>Seguro:</b> cubre el 60 % de lo robado, sin deducible.</li><li><b>Denuncia a Carabineros:</b> los cabos pueden recuperar algo del faltante, pero casi nunca lo logran. Sin seguro, a lo más recuperan el 20 %.</li><li>Si un día no alcanza para la cuota, la cobertura se suspende.</li></ul>
  <h3>Caja fuerte</h3>
  <p>Disponible desde la jornada 6. Cuesta $15.000 y guarda hasta $300.000. Lo que está dentro <b>no se puede robar</b>. En ${mb('CAJA FUERTE','cream')} escribes el monto a depositar o retirar. El dinero guardado no se usa solo para pagar: hay que retirarlo.</p>
  <h3>Gastos sorpresa</h3>
  <p>Desde la jornada 10 pueden descomponerse cosas, de a una y sumándose con los días. Siguen así hasta que las repares en ${mb('REPARACIONES','amber')} con dinero de la casa:</p>
  <ul class="mcheck"><li><b>Teléfono ($12.000, desde la jornada 15):</b> no puedes llamar a los médicos.</li><li><b>Computador ($18.000, desde la jornada 10):</b> el registro SIS no funciona.</li><li><b>Refrigerador ($25.000, desde la jornada 16):</b> no se pueden dispensar medicamentos refrigerados (insulinas, semaglutida, liraglutida y suspensiones de amoxicilina). Devuelve al paciente.</li><li><b>Gotera ($15.000, desde la jornada 12):</b> cada día sin reparar se pierden 1 o 2 unidades de un medicamento al azar. Aparecen como merma en el libro al cierre del turno.</li><li><b>Cortina trabada ($9.000, desde la jornada 14):</b> llega la mitad de los pacientes comunes; los personajes especiales del día llegan igual.</li></ul>
  <h3>Tienda en línea (MercaFarma.cl)</h3>
  <p>Desde la jornada 11, en la casa, ${mb('TIENDA EN LÍNEA','blue')} vende <b>mejoras</b> que bajan un 75 % la probabilidad de una falla (no la eliminan; computador $50.000, techo $45.000, cortina $30.000, teléfono $25.000, refrigerador $60.000; puedes comprar cada mejora cuando quieras, incluso antes de que ocurra la falla) y <b>objetos</b> (dulces, tela limpia; hasta 3 de cada uno por día). Comprar una mejora también repara esa falla si estaba rota; después sigue pudiendo ocurrir, pero rara vez.</p>
  <h3>Trébol de 4 hojas</h3>
  <p>Se compra en la tienda ($15.000, uno por día) y se usa desde el inventario de regalos. Durante las <b>3 jornadas siguientes</b> aumenta en un 50 % (×1,5) la probabilidad diaria de los personajes especiales que aparecen al azar. Es un aumento relativo: los más raros siguen siendo raros, y los que llegan en un día fijo no cambian.</p>
  <h3>Si falla algo y no puedes despachar</h3>
  <p>Con el refrigerador descompuesto, devuelve la receta con el motivo «Refrigerador descompuesto» (en «Edad y stock»). No es un error tuyo: <b>el paciente vuelve al día siguiente con la misma receta</b>, y seguirá volviendo cada día hasta que puedas despacharle el medicamento.</p>
  <h3>Reposición</h3>
  <p>Desde la jornada 5, cuando Interfurry da por terminado el periodo de gracia, cada caja de reposición cuesta $1.500. La factura se descuenta con los gastos del día.</p>
  <p><b>Desde la jornada 20 Interfurry ya no repone.</b> (Más abajo: sueldo con comisión, existencias y clausura.)</p>
  <p> Los medicamentos se piden en ${mb('TIENDA EN LÍNEA','blue')} → pestaña <b>PEDIDOS</b> (disponible desde la noche de la jornada 19): busca el medicamento, arma el carrito (hasta 8 productos y 10 cajas de cada uno) y paga al tiro, con $1.500 de despacho por pedido. Todo el pedido llega en <b>una sola caja</b>, a la <b>jornada siguiente</b>, con una sola guía. Si pediste un único producto puede venir con errores (faltan cajas, sobran, llegó otro producto o una viene dañada): se revisa y se reporta igual que antes. Si no pides nada, ese día no llega ninguna entrega. En <b>PEDIDOS</b> la lista <b>RECOMENDADOS</b> te muestra lo que se está acabando y el botón <b>AGREGAR LO QUE FALTA</b> arma el pedido por ti.</p>
  <h3>Sueldo con comisión (desde la jornada 20)</h3>
  <p>Ganas un <b>sueldo base de $32.000</b> por jornada más una <b>comisión por cada despacho correcto</b> según el tipo de medicamento: genérico $1.000 · común $2.000 · alto costo $4.000 · controlado $6.500 · refrigerado especial $8.000 (tope $30.000 al día). Devolver o denunciar bien una receta mala paga $500. Despachar mal no paga nada y trae multas. Cada caja que pides cuesta cerca del 40 % de lo que te pagan por despacharla, más $1.500 de despacho por pedido.</p>
  <h3>Existencias y clausura</h3>
  <p>Desde la jornada 20 <b>todos los medicamentos tienen stock</b>. Si un paciente con la receta <b>completamente en regla</b> se va sin su medicamento porque no hay stock, recibes un <b>strike</b>. Si hay algún error en la receta, devolverla o denunciarla no cuenta. <b>Cuatro strikes en cinco jornadas y la SEREMI clausura la farmacia</b>: se acaba el juego. Cada mañana el aviso <b>STOCK BAJO</b> te dice qué pedir.</p>
  <h3>Quiebra</h3>
  <p>Si tu deuda llega a $300.000, el banco embarga la farmacia y el juego termina. Desde $180.000 recibes un aviso. Abona la deuda en la casa cuando puedas.</p>
  <p class="tiny muted">Montos y probabilidades de esta ficción; no reflejan costos reales.</p>`,
 CONTROLES:()=>`<h3>Controles del juego</h3>
  <table class="data-table mtable"><thead><tr><th>Acción</th><th>Qué hace</th></tr></thead><tbody>
   <tr><td>Arrastrar con el mouse</td><td>Mueve los documentos sobre el escritorio.</td></tr>
   <tr><td>Doble clic en un documento</td><td>Abre la inspección.</td></tr>
   <tr><td>${mb('+ ZOOM','dark')} ${mb('− ZOOM','dark')}</td><td>Aumento en la inspección.</td></tr>
   <tr><td>ESC</td><td>Regresa a la pantalla anterior.</td></tr>
   <tr><td>Clic en la caja (recepción)</td><td>La abre; luego clic en los medicamentos para examinarlos.</td></tr>
   <tr><td>${mb('GUARDAR PARTIDA','cream')}</td><td>Guarda tu progreso.</td></tr>
   <tr><td>${mb('? MANUAL','dark')}</td><td>Abre este manual desde cualquier pantalla.</td></tr>
  </tbody></table>
  <h3>Regalos y objetos</h3>
  <div class="mgifts">${[['chocolate.png','Chocolate'],['caramelo-cuarto-hora.png','Caramelo'],['bombon-licor.png','Bombón de licor'],['coupon.png','Cupón'],['tela-limpia.png','Tela limpia'],['tela-sucia.png','Tela sucia'],['carta-tarot.png','Carta de tarot'],['sopaipillas.png','Sopaipillas']].map(([f,n])=>`<figure><img src="${assetUrl('assets/gifts/'+f)}" alt="${n}" loading="lazy"><figcaption>${n}</figcaption></figure>`).join('')}</div>
  ${mbs(mb('GUARDAR REGALO','green'),mb('NO GUARDAR','dark'),mb('VER INVENTARIO','cream'))}
  <ul class="mcheck"><li>Los regalos quedan en el inventario narrativo; cada objeto se usa <b>una sola vez</b>.</li><li>Los cupones se aplican a mano desde Regalos, en la casa y antes de pagar.</li><li>Los dulces se pueden comer o regalar a Charlitos al final del día. El bombón de licor solo lo puede comer un adulto.</li><li>Los objetos también se pueden vender al precio fijado o botar.</li></ul>
  <h3>Charlitos y su salud</h3>
  <p>Charlitos puede tener crisis de salud (los días 4, 8, 12… y de vez en cuando al azar, mientras no esté hospitalizado). Si acumula tres crisis desde su último ingreso, lo hospitalizan: desde la jornada siguiente son tres días a $10.000 cada uno y recibe el alta al tercero. No depende de tus errores profesionales.</p>`,
 'SOBRE LOS DATOS':()=>'<h3>Sobre los datos</h3><p>Los nombres, fotografías, RUT, números de documento, firmas, folios, recetas, instituciones, fechas y situaciones de RECIPE, PLEASE se utilizan como parte de una simulación narrativa. Los personajes, pacientes, establecimientos y profesionales están creados para el videojuego; cualquier parecido con la realidad es coincidencia. Los casos no reemplazan las normas ni los procedimientos sanitarios vigentes.</p>'
 };
 if(tab==='MEDICAMENTOS')return catalogHtml();
 return (tabs[tab]||tabs.INICIO)();
}

function catalogHtml(){
 const grHtml=GROUP_NAMES.map(gr=>{
  const rows=Object.entries(DRUGS).filter(([id,d])=>d.group===gr).map(([id,d])=>`<div class="catalog-entry"><b>${escapeText(d.name)}</b> · ${escapeText(d.mg)} <small>${escapeText(d.form)}${d.kind==='RETENIDA_COMUN'?' · RETENIDA (SIN LIBRO)':''}${d.reg?' · CHEQUE · Nº de Registro '+escapeText(d.reg):''}</small></div>`).join('');
  return `<details class="catalog-group"><summary>${escapeText(gr)}</summary>${rows}</details>`;
 }).join('');
 const controlled=CONTROLLED_IDS.map(id=>`<div class="catalog-entry"><b>${escapeText(drugName(id))}</b> · ${DRUGS[id].kind} · ${escapeText(DRUGS[id].pack)}${DRUGS[id].reg?' · <b>Nº de Registro '+escapeText(DRUGS[id].reg)+'</b>':''}</div>`).join('');
 return `<h3>Catálogo de principios activos · Chile 2026</h3><p><b>${SIMPLE_IDS.length} presentaciones no controladas</b> en cinco grupos, más <b>${CONTROLLED_IDS.length} presentaciones sujetas a control legal</b>. Selección inicial referencial y no inventario exhaustivo de registros ISP.</p><p>Las recetas simples no generan folios ni asientos en el libro de control. Las recetas retenidas comunes (p. ej., antibióticos seleccionados, antifúngicos, antiparasitarios y corticoides) se archivan sin folios de libro especial. Condiciones de venta simplificadas para el videojuego, no referencia sanitaria oficial.</p><p><a href="https://registrosanitario.ispch.gob.cl/" target="_blank" rel="noopener noreferrer">Verificador oficial ISP</a></p>${grHtml}<details class="catalog-group"><summary>CONTROL LEGAL · RETENIDA (${RETENIDA_IDS.length})</summary>${RETENIDA_IDS.map(id=>`<div class="catalog-entry"><b>${escapeText(drugName(id))}</b> · ${escapeText(DRUGS[id].pack)}</div>`).join('')}</details><details class="catalog-group"><summary>CONTROL LEGAL · RECETA CHEQUE (${CHEQUE_IDS.length})</summary>${CHEQUE_IDS.map(id=>`<div class="catalog-entry"><b>${escapeText(drugName(id))}</b> · ${escapeText(DRUGS[id].pack)}${DRUGS[id].reg?' · <b>Nº de Registro '+escapeText(DRUGS[id].reg)+'</b>':''}</div>`).join('')}</details>`;
}
function calendarHtml(){
 const now=parseCalendarDate(dateOf(game.day)),weekday=now.getUTCDay(),monthYear=now.toLocaleString('es-CL',{timeZone:'UTC',month:'long',year:'numeric'});
 const start=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),1));const last=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+1,0));
 const weekdayOffset=(start.getUTCDay()+6)%7;
 let cells='';for(let i=0;i<weekdayOffset;i++)cells+='<span class="calendar-blank"></span>';
 for(let d=1;d<=last.getUTCDate();d++)cells+=`<span class="calendar-date ${d===now.getUTCDate()?'current':''}">${d}</span>`;
 const p=game.scene==='counter'||game.scene==='inspect'?game.patients[game.patientIndex]:null;
 const result=p&&!isPaperEvent(p)&&p.kind!=='bribe'&&p.kind!=='donVictor'&&p.kind!=='carabineros'?idDocumentCheck(p,{checkRegistry:p.identityScan==='mismatch'}):null;
 return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal calendar-modal"><div class="section-head"><h2>▦ CALENDARIO · ${escapeText(monthYear.toUpperCase())}</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><div class="paper"><h3>HOY · ${dateOf(game.day)}</h3><div class="calendar-grid">${['L','M','M','J','V','S','D'].map(t=>`<strong>${t}</strong>`).join('')}${cells}</div><p><b>Reglas de cédulas en el juego:</b> emisión futura = documento sospechoso; vencimiento anterior a hoy = vencida; vencimiento hoy = todavía vigente. La vigencia configurada es de 7 u 8 años.</p>${p&&!p.noDocument&&result&&game.idRequested||p?.gaveId&&!p?.noDocument&&result?`<div class="calendar-status ${result.status==='valid'?'calendar-valid':'calendar-warning'}"><b>Cédula presentada:</b> ${escapeText(result.reason)}<div class="mini">Emisión: ${escapeText(p.idIssued)} · Vencimiento: ${escapeText(p.idExpires)}</div></div>`:''}<p class="tiny">El calendario avanza al cerrar cada jornada; no cambia la fecha del dispositivo.</p></div></div></div>`;
}
const TACA_PRIZE=25000;
const TACA={
 2:['El trato de los lápices',{show:'Muéstrame cómo fue',benja:'¿Y Benjamín qué hizo?'}],
 9:['La inscripción',{attack:'Jugar en ataque',goal:'Jugar al arco'}],
 10:['El gol de la victoria',{pass:'Pasarle la pelota a Charlitos',shoot:'Tirar al arco'}]
};
function tacaPending(){
 return game?.scene==='home'&&Object.prototype.hasOwnProperty.call(TACA,game.day)&&!game.carlitosArc?.[game.day]?.closed;
}
function tacaHtml(){
 if(!tacaPending())return '';
 const day=game.day;
 const [title,options]=TACA[day];
 const choice=game.carlitosArc?.[day]?.choice;
 const intro=game.carlitosArc?.[2]?.choice;
 const role=game.carlitosArc?.[9]?.choice;
 const img=(name,alt)=>`<img class="taca-${name}" src="${assetUrl('assets/carlitos/'+name+'.webp')}" alt="${alt}">`;
 let text,visual;
 if(day===2){
  text=choice==='show'?'Ya, visto desde acá, fue peor. ¡Le pegué al arco equivocado!':choice==='benja'?'El Benja también se equivocó de arco. Empatamos y acordamos buscar pareja para el campeonato del barrio.':'El Benja me cambió dos lápices por un turno en el taca-taca del recreo. Metí un gol al tiro. Fue en mi propio arco, pero igual cuenta como gol, ¿cierto?';
  visual=img('jugador','Charlitos sonríe')+`<div class="taca-lapices ${choice==='show'?'autogol':''}" aria-hidden="true"><i></i><i></i><b></b></div>`;
 }else if(day===9){
  const callback=intro==='show'?'Esta vez te voy a mostrar cuál es nuestro arco. ':intro==='benja'?'El Benja inscribió a su hermana. ':'';
  text=choice==='attack'?'Ya, tú adelante. Yo me quedo al arco. Si grito «¡mía!», es que de verdad es mía.':choice==='goal'?'Tú al arco entonces. Yo busco el gol. Te prometo mirar a cuál le estoy pegando.':callback+'Te puse de pareja. Si ganamos, nos dan un trofeo. Si perdemos, igual hay completos.';
  visual=img('jugador','Charlitos levanta la ficha de inscripción');
 }else{
  const roleLine=role==='goal'?'Tú nos cuidaste el arco todo el partido. ':role==='attack'?'Tú partiste en ataque. ':'';
  text=choice==='pass'?'¡Viste que te convenía jugar conmigo! Ese sí fue en el arco correcto.':choice==='shoot'?'¡Golazo! Yo voy a decir que fue jugada preparada.':roleLine+'Vamos dos a dos y queda una pelota. ¿Cómo la jugamos?';
  visual=img('mesa','Mesa de taca-taca')+'<span class="taca-ball" aria-hidden="true"></span>'+
   (choice?img('trofeo','Charlitos y su papá levantan el trofeo'):'')+`<span class="taca-score">${choice?'¡Victoria! · 3 a 2':'2 a 2'}</span>`;
 }
 return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="taca-title"><div class="modal taca-modal">
 <div class="section-head"><h2 id="taca-title">${title}</h2><span class="pill">Día ${day} · Fin del turno</span></div>
 ${day===2?`<blockquote class="taca-diary">${SCHOOL_STORIES[1]}</blockquote>`:''}
 <div class="taca-scene taca-day-${day}${day===10&&choice?' taca-scored taca-shot-'+choice:''}">${visual}</div>
 <p class="taca-speech"><b>Charlitos</b><br>«${escapeText(text)}»</p>${day===10&&choice?`<p class="taca-prize" role="status"><b>🏆 ¡Campeones!</b> Premio de $${TACA_PRIZE.toLocaleString('es-CL')} · Ánimo +20 para Charlitos y QF.</p>`:''}
 <div class="btn-row">${choice?btn('Cerrar','taca-close','cream'):Object.entries(options).map(([key,label])=>btn(label,'taca-choice','cream',`data-choice="${key}"`)).join('')}</div></div></div>`;
}
function tacaChoose(choice){
 if(ui.modal!=='taca'||!tacaPending()||game.carlitosArc?.[game.day]?.choice)return;
 if(!Object.prototype.hasOwnProperty.call(TACA[game.day][1],choice))return;
 if(!game.carlitosArc)game.carlitosArc={};
 game.carlitosArc[game.day]={choice,closed:false};
 if(game.day===10&&!TACA_PREVIEW){
  // Ganar el campeonato: premio en dinero y ánimo para Charlitos y QF.
  game.cash+=TACA_PRIZE;changeMood('carlitos',20,'Ganó el campeonato de taca-taca');changeMood('qf',20,'Ganó el campeonato de taca-taca');
  record(`Campeonato de taca-taca ganado: premio de $${TACA_PRIZE.toLocaleString('es-CL')} y +20 de ánimo para Charlitos y QF.`);
 }
 save();render();
}
function tacaClose(){
 if(ui.modal!=='taca'||!tacaPending()||!game.carlitosArc?.[game.day]?.choice)return;
 game.carlitosArc[game.day].closed=true;ui.modal=null;
 if(TACA_PREVIEW){
  const next={2:9,9:10}[game.day];
  if(next){openTacaPreview(next);return;}
  game=null;menuHtml();
  return;
 }
 save();render();
}
function openTacaPreview(day){
 game.scene='close';game.day=day;game.dayPay=false;game.daySummary=null;
 closeDayGoHome();
}

function modalHtml(){
 if(META_MODALS.includes(ui.modal))return metaModalHtml();
 if(ui.modal==='day-summary')return daySummaryHtml();
 if(ui.modal==='robbery')return robberyHtml();
 if(ui.modal==='mood-alert'){const c=ui.moodAlertWho==='carlitos',n=Math.round(c?game.moodCarlitos:game.moodQf);return `<div class="overlay mood-siren" role="alertdialog" aria-modal="true" aria-label="Alerta de ánimo"><div class="modal strike-modal"><div class="siren" aria-hidden="true">⚠</div><h2>ALERTA: ÁNIMO MUY BAJO</h2><p>${c?'El ánimo de Charlitos':'Tu ánimo'} cayó a <b>${n}/100</b>. Si llega a 0, la partida termina.</p><p class="small">${c?'Hazle un regalo, dale un dulce o pasa tiempo en casa para que se anime.':'Come un dulce, evita los errores graves y cuida a tu familia para recuperarte.'}</p><div class="btn-row">${btn('ENTENDIDO','close-modal','red')}</div></div></div>`}
 if(ui.modal==='security')return securityHtml();
 if(ui.modal==='insurance')return insuranceHtml();
 if(ui.modal==='safe')return safeHtml();
 if(ui.modal==='cheats')return cheatsHtml();
 if(ui.modal==='shop')return shopHtml();
 if(ui.modal==='stock-strike')return strikeHtml();
 if(ui.modal==='book-warning')return bookWarningHtml();
 if(ui.modal==='dni-gallery')return dniGalleryHtml();
 if(ui.modal==='repairs')return repairsHtml();
 if(ui.modal==='surprise')return surpriseHtml();
 if(['start-choice','prologue','practice-help','practice-complete','practice-outro'].includes(ui.modal))return onboardingModal();let m=ui.modal;if(!m)return '';
 if(m==='taca')return tacaHtml();
 if(m==='compare-documents')return compareDocumentsHtml(game.patients[game.patientIndex]);
 if(m==='return-reason'){
  const group=ui.returnCategory;
  const choice=ui.returnReason;
  return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="return-reason-title"><div class="modal return-reason-modal">
   <div class="section-head"><h2 id="return-reason-title">DEVOLVER RECETA</h2></div>
   <div class="return-reason-layout">
    <nav class="return-categories" aria-label="Categorías de devolución">
     ${RETURN_REASON_GROUPS.map(([label],index)=>btn(label,'return-category',index===group?'green':'dark',`data-index="${index}" aria-pressed="${index===group}"`)).join('')}
    </nav>
    <section class="paper return-reasons" aria-label="${escapeText(RETURN_REASON_GROUPS[group][0])}">
     ${RETURN_REASON_GROUPS[group][1].map(key=>btn(RETURN_REASONS[key],'select-return-reason',key===choice?'green':'cream',`data-reason="${key}" aria-pressed="${key===choice}"`)).join('')}
    </section>
   </div>
   <p class="tiny">Elige un solo motivo. Si hay más de un motivo válido, cualquiera cuenta como correcto.</p>
   <p class="small" role="status">${choice?'Motivo seleccionado: '+escapeText(RETURN_REASONS[choice]):'Selecciona un motivo.'}</p>
   <div class="btn-row">${btn('Confirmar','confirm-return-reason','green',choice?'':'disabled')}${btn('Cancelar','close-modal','dark')}</div>
  </div></div>`;
 }
 if(m==='qr-used'){
  const p=game.patients?.[game.patientIndex];
  if(!p||p.done||p.qrValidation!=='dispensed')return '';
  const previous=electronicUseRecord(p);
  return `<div class="overlay used-rx-overlay" role="dialog" aria-modal="true" aria-label="Receta electrónica ya despachada"><div class="modal used-rx-modal">
    <div class="used-rx-stamp">▦ VERIFICADOR DE RECETAS ELECTRÓNICAS</div>
    <h2>RECETA DESPACHADA</h2>
    <div class="paper"><p>El código electrónico <b>${escapeText(p.folio)}</b> ya figura como dispensado.</p>
    <p><b>Paciente:</b> ${escapeText(p.name)}<br><b>Medicamento:</b> ${escapeText(drugName(p.drug))}</p>
    ${previous?`<p class="mini">Primer despacho registrado: ${escapeText(dateOf(previous.day))} · ${escapeText(previous.ref||'Registro electrónico')}</p>`:''}
    <p class="warning">Un segundo despacho con este código sería irregular.</p></div>
    <p class="small">Puedes destruir la copia presentada o devolverla. Si la devuelves, el paciente podría intentar usarla otro día.</p>
    <div class="btn-row">${btn('✕ DESTRUIR RECETA','destroy-used-qr','red')}${btn('↶ DEVOLVER RECETA','return-used-qr','amber')}${btn('VOLVER AL MESÓN','close-modal','cream')}</div>
   </div></div>`;
 }
 if(m==='fingerprint'){
  const p=game.patients?.[game.patientIndex];if(!p)return '';
  const phase=ui.fingerprintPhase||'ready';
  const result=p.identityScan;
  const state=result==='match'?'match':result==='mismatch'?'mismatch':phase;
  return `<div class="overlay fingerprint-overlay" role="dialog" aria-modal="true" aria-label="Lector de identidad"><div class="modal fingerprint-modal">
   <div class="section-head"><h2>▧ VERIFICACIÓN DE IDENTIDAD</h2><button class="smallbtn" data-action="close-modal" ${phase==='scanning'?'disabled':''}>✕</button></div>
   <div class="fingerprint-reader ${state}">
    <div class="fingerprint-info"><span>LECTOR DE HUELLA</span><span>${phase==='scanning'?'ANALIZANDO...':result?'RESULTADO REGISTRADO':'ESPERANDO DEDO'}</span></div>
    <div class="fingerprint-console">
      <div class="scanner-housing"><div class="scanner-glass"><svg class="fingerprint-lines" viewBox="0 0 120 132" aria-hidden="true"><g fill="none" stroke="#a9e1cd" stroke-width="3" stroke-linecap="round"><path d="M59 124C17 119 12 77 16 51 21 22 42 13 61 12c34-1 52 31 47 60-3 20-7 41-26 51"/><path d="M58 112C27 108 23 76 26 54 29 34 43 24 61 24c22 0 38 21 36 43-1 18-6 38-20 46"/><path d="M58 102C37 99 35 74 36 58c2-16 9-25 26-25 19 0 28 17 26 34-2 15-6 28-18 35"/><path d="M58 90C47 87 44 72 46 58c1-11 6-15 16-15 13 0 18 11 16 24-2 13-4 20-12 24"/><path d="M58 79c-3-4-4-14-2-21 1-7 10-7 11 0 2 9 0 17-4 21"/></g></svg><div class="scan-line"></div></div><div class="fingerprint-led"></div><div class="fingerprint-label">LECTOR 01</div></div>
      <div class="fingerprint-hand"><img src="${assetUrl('assets/fingerprint_hand.webp')}" alt="" aria-hidden="true" draggable="false"></div>
    </div>
   </div>
   <div class="fingerprint-result" aria-live="polite">${result==='match'?'<strong class="fingerprint-pass">● IDENTIDAD CONFIRMADA</strong><p>La huella corresponde a la identidad registrada en la cédula. Los cambios de apariencia no constituyen suplantación.</p>':result==='mismatch'?'<strong class="fingerprint-deny">● IDENTIDAD NO COINCIDENTE</strong><p>La huella no coincide con la registrada para esta cédula. Notifica a Policía por carnet presuntamente falsificado.</p>'+(game.tutorial?'<p class="fingerprint-next"><b>Siguiente paso:</b> cierra este resultado, pulsa <b>Notificar</b> y elige «Avisar a Policía · Carnet presuntamente falsificado».</p>':''):phase==='scanning'?'<strong>COMPARANDO HUELLAS...</strong><p>Analizando la impresión del lector.</p>':'<strong>COLOQUE EL DEDO EN EL LECTOR</strong><p>Compara la identidad de la persona con el documento presentado.</p>'}</div>
   <div class="btn-row">${!result&&phase!=='scanning'?btn('COLOCAR DEDO · INICIAR','scan-fingerprint','green'):''}${phase!=='scanning'?btn(result?(result==='mismatch'&&game.tutorial?'CERRAR Y NOTIFICAR':'CERRAR RESULTADO'):'VOLVER A INSPECCIÓN','close-modal','cream'):''}</div>
  </div></div>`;
 }
 if(m==='calendar')return calendarHtml();
 if(m==='phone'&&phoneBroken())return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal phone-panel"><div class="section-head"><h2>☎ TELÉFONO · FUERA DE SERVICIO</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><div class="notice warn" role="status"><b>TELÉFONO ROTO</b><p>${game.repairs?.phone?'El teléfono de la farmacia quedó descompuesto. No puedes llamar a los médicos ni revisar las notificaciones hasta repararlo (REPARACIONES, en la casa; o compra el teléfono antigolpes en la tienda).':'Se te cayó el teléfono de la farmacia y la pantalla quedó trizada. Hoy no puedes llamar a los médicos ni revisar las notificaciones. Ya encargaron uno nuevo.'}</p></div><div class="btn-row">${btn('CERRAR','close-modal','cream')}</div></div></div>`;
 if(m==='phone'){
  let notes=(game.notifications||[]).filter(n=>ui.notificationFilter==='Todos'||n.type===ui.notificationFilter);
  return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal phone-panel"><div class="section-head"><h2>☎ TELÉFONO · NOTIFICACIONES</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><p class="small">Archivo permanente de alertas. Puedes consultar folios robados, pedidos, avisos SIS y observaciones.</p><div class="tabs">${['Todos','alerta','pedido','sistema','seremi','seguridad'].map(f=>`<button class="tab ${ui.notificationFilter===f?'active':''}" data-action="phone-filter" data-filter="${f}">${f==='Todos'?'TODOS':f.toUpperCase()}</button>`).join('')}</div><div class="notification-list">${notes.map(n=>`<article class="notification-item"><div class="notification-meta">DÍA ${z(n.day)} · ${escapeText(n.type.toUpperCase())}</div><h3>${escapeText(n.title)}</h3><p>${escapeText(n.body)}</p></article>`).join('')||'<p>Sin notificaciones de este tipo.</p>'}</div><div class="btn-row">${btn('VOLVER AL JUEGO','close-modal','cream')}</div></div></div>`;
 }
 if(typeof m==='string'&&m.startsWith('intro:'))return introHtml(m.slice(6));
 if(m==='year-end')return yearEndHtml();
 if(m==='sis-intro')return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="sis-intro-title"><div class="modal sis-intro-modal"><div class="sis-intro-icon" aria-hidden="true">▣</div><h2 id="sis-intro-title">¡NUEVO BOTÓN! REGISTRO SIS</h2><p>Consulta si un prescriptor está inscrito y compara su firma. Lo encuentras al pulsar «VERIFICAR».</p><div class="btn-row">${btn('ENTENDIDO','sis-intro-ok','green')}${btn('VER TUTORIAL','sis-tutorial','cream')}</div></div></div>`;
 if(m==='sis'){
  const p=game.patients[game.patientIndex];
  const found=p&&game.sisChecks[p.folio];
  return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal sis-panel"><div class="section-head"><h2>▣ REGISTRO SIS · SIMULACIÓN</h2><button class="smallbtn" data-action="close-modal">✕</button></div><div class="paper"><p class="mini">Registro de prestadores <b>ficticios</b> del videojuego. No realiza consultas reales en internet.</p>${p&&p.kind!=='bribe'?`<div class="form-line"><label>Prescriptor indicado en receta</label><div class="field static-field">${escapeText(prescriberNameOnPrescription(p))}</div></div><div class="form-line"><label>RUT indicado en la receta</label><div class="field static-field">${escapeText(p.prescriberRut||'Pendiente')}</div></div>${found?sisResultHtml(p):'<p>Presiona CONSULTAR para buscar al profesional en el registro ficticio del juego.</p>'}`:'<p>Abre este registro durante una atención para verificar al prescriptor.</p>'}</div><div class="btn-row">${p&&p.kind!=='bribe'?btn('⌕ CONSULTAR REGISTRO','sis-check','blue'):''}${btn('CERRAR','close-modal','cream')}</div></div></div>`;
 }
 if(m==='gift-reveal'){
  const g=game.pendingGift;
  if(!g)return '';
  const once=g.event===ONCE_GIFT,pudu=g.event===PUDU_EVENT;
  const choice=game.neighborsOnce?.choice;
  const onceText=choice==='share'
   ?'Repartes las seis sopaipillas. Desde la fila alguien dice «con pebre, obvio». Por primera vez en toda la tarde, los dos vecinos que venían discutiendo se ponen de acuerdo.'
   :choice==='home'
    ?'Envuelves el plato para llevarlo a casa. Charlitos ya tiene con quién compartir la once.'
    :'Antes de cerrar, una vecina te deja seis sopaipillas calentitas. «Están recién hechas. Usté vea con quién las comparte».';
  const onceButtons=choice?btn('LISTO','once-close','green'):btn('LLEVAR A CASA','once-home','green')+btn('COMPARTIR EN LA FILA','once-share','cream');
  return `<div class="overlay gift-overlay" role="dialog" aria-modal="true" aria-label="${once?'La once de los vecinos':'Regalo sorpresa de un paciente'}"><div class="modal gift-reveal"><div class="gift-rays">✶ &nbsp; ✷ &nbsp; ✶</div><div class="eyebrow">¡UNA SORPRESA!</div><h2>${once?'LA ONCE DE LOS VECINOS':pudu?'PAGO EN CARTAS':'REGALO DE PACIENTE'}</h2><div class="gift-hero">${giftSprite(g)}</div><h3>${escapeText(g.item)}</h3><p>${once?onceText:pudu?'Cifunando no tiene dinero para pagarte y te ofrece, con una sonrisa, una carta Bolsillomón como pago: el Pudú Brasa, una de las más cotizadas del mercado. Dicen que se puede vender por $2.000.000.':g.effect==='coupon'?`Podrás descontar ${g.pct}% de una compra de medicamentos de Charlitos en casa.`:g.item===CLEAN_CLOTH?'Creo que esto me puede servir.':g.item===DIRTY_CLOTH?'Don Invictus dejó esta tela sobre el mesón. Está sucia, pero quizá se pueda lavar y servir para algo.':g.item===OPTIMUS_PAN?'Cabo Azucarinas y Cabo Carahue te dejan un Optimus Pan: un Transformer ya transformado, edición especial. Dicen que se vende a $500.000, pero te lo regalan porque les caes bien. (Su precio de venta real es de $5.000).':g.item==='Papel en chino'?'El visitante te dejó una nota en mandarín. No es una receta, pero quizá quieras conservarla.':isSweet(g)?'Puedes comer este dulce durante el turno, venderlo o guardarlo para regalarlo a Charlitos al llegar a casa (excepto el bombón con licor).':`Un objeto curioso que puedes guardar en tu colección.`}</p><div class="btn-row">${once?onceButtons:pudu?btn('ACEPTAR','accept-card','green'):btn('GUARDAR REGALO','keep-gift','green')+btn('VER INVENTARIO','gift-inventory','cream')+btn('NO GUARDAR','decline-gift','dark')}</div></div></div>`;
 }
 if(m==='gifts'){
   const items=(game.gifts||[]).map((g,i)=>{
     if(g.used)return '';
     const price=giftSalePrice(g), available=!g.used;
     if(g.item===DIRTY_CLOTH||g.item===CLEAN_CLOTH){
      const dirty=g.item===DIRTY_CLOTH;
      const controls=available?`<div class="gift-controls cloth-actions">
        ${dirty?`<button class="smallbtn gift-action" data-action="sell-gift" data-index="${i}">Vender · ${pesos(price)}</button>`:''}
        <button class="smallbtn gift-action gift-drop" data-action="discard-gift" data-index="${i}">Botar</button>
        ${dirty?`<button class="smallbtn gift-action" data-action="wash-school-cloth" data-index="${i}">Lavar</button>`:''}
       </div>`:`<span class="tag-dim">${escapeText(g.usedBy)} · día ${g.usedOnDay}</span>`;
      return `<article class="gift-item ${available?'':'used'}">${giftSprite(g)}<div class="gift-info"><b>${escapeText(g.item)}</b><p class="small">${dirty?'Tela de Don Invictus':'creo que esto me puede servir'}</p></div>${controls}</article>`;
     }
     const sweet=isSweet(g),giveAllowed=available&&canGiftCarlitos(g)&&game.scene==='home';
     const priceText=price===null?'Valor de venta no definido':g.item===OPTIMUS_PAN?`Dicen que vale ${pesos(OPTIMUS_RUMOR_PRICE)} · Valor real de venta: ${pesos(price)}`:`Valor de venta: ${pesos(price)}`;
     const disabled=(okay,reason='Acción no disponible para este objeto')=>okay?'':` disabled title="${escapeText(reason)}"`;
     const controls=!available?`<span class="tag-dim">${escapeText(g.usedBy||'UTILIZADO')} · día ${g.usedOnDay||game.day}</span>`:
       `<div class="gift-controls gift-four-actions">
         ${g.effect==='clover'?`<button class="smallbtn gift-action" data-action="use-clover" data-index="${i}"${cloverOn()||game.cloverUntil>=game.day?' disabled title="Ya hay un trébol activo"':''}>USAR TRÉBOL</button>`:''}<button class="smallbtn gift-action" data-action="give-sweet" data-index="${i}" ${disabled(giveAllowed,!sweet?'Este objeto no es un dulce':!canGiftCarlitos(g)?'No se le puede dar licor a un niño':'Solo disponible al terminar el turno en casa')}>REGALAR A CHARLITOS</button>
         <button class="smallbtn gift-action" data-action="eat-sweet" data-index="${i}" ${disabled(sweet,'Solo se pueden comer dulces')}>COMER</button>
         <button class="smallbtn gift-action" data-action="sell-gift" data-index="${i}" ${disabled(price!==null,'Este objeto aún no tiene valor de venta')}>VENDER${price===null?'':` · ${pesos(price)}`}</button>
         <button class="smallbtn gift-action gift-drop" data-action="discard-gift" data-index="${i}">BOTAR</button>
       </div>${g.effect==='coupon'&&game.scene==='home'&&!game.daySummary?`<button class="smallbtn gift-coupon-btn" data-action="apply-coupon" data-index="${i}">APLICAR CUPÓN ${g.pct}% A TRATAMIENTO</button>`:''}`;
     return `<article class="gift-item ${available?'':'used'}">${giftSprite(g)}<div class="gift-info"><b>${escapeText(g.item)}</b><p class="small">Día ${g.day} · ${g.effect==='coupon'?'Cupón de '+g.pct+'%':g.effect==='clover'?'Amuleto de 3 jornadas':sweet?'Dulce consumible':g.item==='Luca'?'Dinero':'Coleccionable'}</p><p class="small gift-price">${priceText}</p></div>${controls}</article>`;
   }).join('');
   return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Inventario de regalos"><div class="modal gifts-modal"><div class="section-head"><h2>♢ REGALOS DE PACIENTES</h2><button class="smallbtn" data-action="close-modal">✕ CERRAR</button></div><p class="small">Cada obsequio se puede usar una sola vez. Los dulces mejoran el ánimo, los cupones abaratan el tratamiento y los recuerdos pueden venderse o descartarse.</p><div class="mood-duo">${moodBar('QF',game.moodQf,'qf')}${moodBar('CHARLITOS',game.moodCarlitos,'carlitos')}</div><div class="gift-list">${items||'<p>Todavía no tienes regalos. Algunos pacientes dejan sorpresas después de atenderlos.</p>'}</div><div class="btn-row">${btn('VOLVER AL JUEGO','close-modal','cream')}</div></div></div>`;
 }
 if(m==='manual')return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal"><div class="section-head"><h2>▤ MANUAL DEL FARMACÉUTICO</h2><button class="smallbtn" data-action="close-modal">✕</button></div>${!game.tutorial&&!game.mfTutorial?btn('REPETIR TURNO DE PRÁCTICA · DÍA 0','practice-replay','green')+btn('TUTORIAL · REGISTRO SIS','sis-tutorial','cream')+btn('TUTORIAL · PEDIDOS MERCAFARMA','mf-tutorial','cream'):''}<div class="tabs">${MANUAL_TABS.map(t=>`<button class="tab ${ui.manual===t?'active':''}" data-action="manual-tab" data-tab="${t}">${t}</button>`).join('')}</div><div class="paper">${manualTabHtml(ui.manual)}</div><p class="tiny muted">El marco normativo es intencionalmente simplificado para la ficción; no utilices este manual como instrucción profesional sanitaria.</p></div></div>`;
 if(m==='report')return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal"><div class="section-head"><h2>! REPORTAR DIFERENCIA DE PEDIDO</h2><button class="smallbtn" data-action="close-modal">✕</button></div><div class="paper"><p>Guía <b>${game.delivery.id}</b> · ${game.delivery.lines?game.delivery.lines.map(x=>drugName(x.drug)).join(" / "):drugName(game.delivery.drug)}</p><p>Unidades documentadas: <b>${game.delivery.expected}</b></p><div class="form-line"><label for="actualCount">Cantidad físicamente recibida</label><input id="actualCount" class="field" type="number" min="0" max="40" value="${ui.reportCount}"></div><div class="form-line"><label for="reportKind">Tipo de incidencia</label><select id="reportKind" class="field"><option value="" selected>Seleccionar incidencia…</option><option value="missing" ${ui.reportType==='missing'?'selected':''}>Faltante</option><option value="surplus" ${ui.reportType==='surplus'?'selected':''}>Sobrante</option><option value="wrong" ${ui.reportType==='wrong'?'selected':''}>Principio activo / concentración incorrecta</option><option value="damaged" ${ui.reportType==='damaged'?'selected':''}>Caja dañada</option></select></div><p class="mini">Solo se ingresa al sistema stock apto; las unidades en cuarentena se mantienen separadas.</p></div><div class="btn-row">${btn('CONFIRMAR REPORTE','confirm-report','green')}${btn('CANCELAR','close-modal','dark')}</div></div></div>`;
 if(m==='notify'){
  const practicePolice=Boolean(game.tutorial&&practiceStep()?.key==='fakeid');
  const p=game.patients[game.patientIndex];
  return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Notificar a las autoridades"><div class="modal notify-menu ${practicePolice?'practice-police':''}"><div class="section-head"><h2>⚠ NOTIFICAR O RETENER</h2><button class="smallbtn" data-action="close-modal">✕</button></div><p class="notify-intro">${practicePolice?'La huella no coincide con el DNI. En este caso, selecciona «Avisar a Policía · Carnet presuntamente falsificado».':'Elige qué hacer con el documento o cómo informar el incidente.'}</p><div class="notify-options"><button class="notify-option" data-action="notify-police-bribe"><span class="notify-option-icon">⚖</span><span><b>AVISAR A POLICÍA</b><small>Intento de soborno</small></span></button><button class="notify-option" data-action="notify-police-id"><span class="notify-option-icon">▣</span><span><b>AVISAR A POLICÍA</b><small>Carnet presuntamente falsificado</small></span></button><button class="notify-option" data-action="notify-police-illegal-practice"><span class="notify-option-icon">⚖</span><span><b>AVISAR A POLICÍA</b><small>${ILLEGAL_PRACTICE_REASON} · se denuncia al emisor</small></span></button><button class="notify-option" data-action="notify-seremi-rx"><span class="notify-option-icon">✚</span><span><b>AVISAR A SEREMI</b><small>Receta presuntamente falsificada · se retiene la receta</small></span></button>${p?.folio&&!isPaperEvent(p)&&p.qrValidation!=='dispensed'?`<button class="notify-option" data-action="retain-unreported"><span class="notify-option-icon">▣</span><span><b>RETENER SIN NOTIFICAR</b><small>Opción de benevolencia · el paciente se retira</small></span></button>`:''}</div><p class="tiny notify-footnote">La denuncia no significa que exista una condena. Las secuencias representan desenlaces narrativos ficticios del juego.</p><div class="btn-row">${btn('CANCELAR Y SEGUIR REVISANDO','close-modal','cream')}</div></div></div>`;
 }
 if(m==='notify-animation'){
  const o=ui.notifyOutcome;if(!o)return '';
  const p=game.patients?.[game.patientIndex]||{};
  const jail=Boolean(o.imprisoned)||(o.success&&o.kind.startsWith('police-')&&!o.investigation);
  const fine=o.success&&o.kind==='seremi-rx'&&!o.warning&&!o.imprisoned&&!o.callConfirmed;
  return `<div class="overlay authority-overlay" role="dialog" aria-modal="true" aria-label="Resultado narrativo de la notificación"><div class="modal notify-result"><div class="section-head"><h2>${o.kind==='seremi-rx'?'✚ SEREMI DE SALUD':'⚖ POLICÍA'}</h2></div><div class="authority-scene ${jail?'police-scene':fine?'seremi-scene':'review-scene'}">
  <div class="authority-backdrop"><span class="authority-brick"></span><span class="authority-brick"></span><span class="authority-brick"></span></div>
  <div class="authority-subject">${o.detainedPrescriber?portraitImg(60,o.detainedPrescriber):subjectPortrait(p,'stage')}</div>
  ${jail?`<div class="jail-bars"><i></i><i></i><i></i><i></i><i></i></div><div class="authority-scene-label">DEPENDENCIAS POLICIALES</div>`:fine?`<div class="fine-ticket"><span>ACTA SANITARIA</span><b>MULTA</b><small>Notificación del caso</small></div>`:`<div class="review-ticket"><b>${o.callConfirmed||o.investigation?'AVISO REGISTRADO':o.warning?'PRIMERA ADVERTENCIA':'EN REVISIÓN'}</b><small>${o.investigation?'Emisora en investigación':o.callConfirmed?'Receta falsa confirmada':o.warning?'Receta cheque requerida':'Sin antecedentes suficientes'}</small></div>`}
  </div><div class="notify-result-copy"><h3>${o.title}</h3><p>${o.description}</p></div><div class="btn-row">${btn('CONTINUAR LA JORNADA →','notify-animation-done','green')}</div></div></div>`;
 }
 if(m==='police')return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal"><div class="section-head"><h2>☎ POLICÍA · AVISO FICTICIO</h2><button class="smallbtn" data-action="close-modal">✕</button></div><div class="paper"><h3>Posible falsedad documental</h3><p>Este aviso queda registrado ante la policía.</p><p>Verifica documentos y título declarado: foto discordante, suplantación profesional, folio denunciado o firma no concordante pueden fundamentar una sospecha; devolver sin denunciar sigue siendo posible. El juego registra solo una denuncia ficticia.</p><p class="mini">Paciente: ${escapeText(game.patients[game.patientIndex].name)}.</p></div><div class="btn-row">${btn('CONFIRMAR AVISO','confirm-police','red')}${btn('CANCELAR','close-modal','cream')}</div></div></div>`;
 if(m==='proof'){
  const issue=game.inspectionIssue||{}, error=issue.error||game.errors.find(x=>x.desc===issue.text);
  const archived=error?.kind==='double'?((game.priorRxUses||[]).find(x=>x.folio===error.rxFolio&&x.drug===error.drug)):null;
  const pending=issue.type==='book'?((issue.kind==='dispatch'?game.dispatches:game.receipts).filter(x=>x.day===issue.day&&x.drug===issue.drug)):[];
  const details=archived?`<div class="proof-list"><p><b>Receta:</b> ${escapeText(archived.folio)}</p><p><b>Medicamento:</b> ${escapeText(drugName(archived.drug))}</p><p><b>Paciente:</b> ${escapeText(archived.patient)}</p><p><b>Fecha de primer despacho:</b> ${dateOf(archived.day)}</p><p><b>Registro:</b> ${escapeText(archived.ref)}</p><p class="mini">La misma receta consta como dispensada en el archivo previo de la farmacia. La fecha de emisión de este caso es ${dateOf(archived.issuedOn)}.</p></div>`:pending.length?`<p><b>${pending.length} movimiento(s) archivado(s).</b></p><p>Presentación: ${escapeText(drugName(issue.drug))} · Fecha original: ${dateOf(issue.day)}</p><p>${escapeText(pending.map(r=>r.ref||r.rxFolio).join(', '))}</p>`:issue.type==='gap'?`<p>Diferencia inventario: <b>${game.inventoryGap?.[issue.drug]||0} caja(s)</b> de ${escapeText(drugName(issue.drug))}. Verificar el recuento físico antes de ajustar el libro.</p>`:'';
  const risks=inspectionReviewReasons(issue,error);
  const explanation=risks.length?`<h4>¿Por qué importa?</h4>${risks.map(reason=>`<p>${escapeText(REVIEW_RISKS[reason]||REVIEW_RISKS['general-review'])}</p>`).join('')}`:'';
  const resolution=issue.proof?'Puedes transcribir el movimiento pendiente con el documento original.':archived?'El historial acredita el primer despacho del folio.':issue.type==='clean'?'':'El expediente no cuenta con un asiento pendiente que pueda rectificarse aquí.';
  return `<div class="overlay" role="dialog" aria-modal="true" aria-label="Respaldo documental"><div class="modal"><div class="section-head"><h2>▣ RESPALDO DOCUMENTAL</h2><button class="smallbtn" data-action="close-modal" aria-label="Cerrar respaldo documental">✕</button></div><div class="paper"><h3>Expediente de revisión</h3><p>${escapeText(issue.text||'Revisión de registros.')}</p>${details}${explanation}${resolution?`<hr><p class="small">${resolution}</p>`:''}</div><div class="btn-row">${btn('VOLVER A FISCALIZACIÓN','close-modal','cream')}</div></div></div>`;
 }
 if(m==='translate-paper')return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal"><h2>TRADUCCIÓN DEL PAPEL</h2><div class="paper"><p class="foreign-symbols">有时候，只有翻译才能理解一些事情。</p><p>«A veces solo hay que traducir para entender algo».</p></div><div class="btn-row">${btn('CERRAR','close-modal','cream')}</div></div></div>`;
 if(m==='history')return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal"><div class="section-head"><h2>▣ HISTORIAL DE JORNADAS</h2><button class="smallbtn" data-action="close-modal">✕</button></div><div class="paper ledger">${game.history.length?game.history.map(x=>`<div class="ledger-row"><b>${escapeText(x.date)}</b> · ${escapeText(x.message)}</div>`).join(''):'Sin movimientos.'}</div></div></div>`;
 if(m==='menu')return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal"><h2>PAUSA · RECIPE, PLEASE</h2><p>Tu partida se guarda automáticamente en este navegador.</p><div class="btn-row">${btn('CONTINUAR','close-modal','green')}${btn('GUARDAR PARTIDA','save','cream')}${(()=>{try{return meta().cheatsUnlocked?btn('TRUCOS','cheats-open','dark'):''}catch(e){return ''}})()}${btn('IR AL INICIO','go-menu','amber')}${btn('REINICIAR PARTIDA','confirm-new','red')}</div></div></div>`;
 if(m==='confirm-new')return `<div class="overlay" role="dialog" aria-modal="true"><div class="modal"><h2>¿COMENZAR DE CERO?</h2><p>Se sustituirá el progreso guardado de esta demo.</p><div class="btn-row">${btn('SÍ, REINICIAR','new','red')}${btn('CANCELAR','close-modal','dark')}</div></div></div>`;
 return '';
}
function inspectionHtml(){
 const issue=game.inspectionIssue||{type:'clean',text:'Revisión de registros y existencias.',proof:false};
 const finished=Boolean(game.inspectionDone);
 const consent=ui.inspectionConsent===issue;
 const result=game.inspectionOutcome||{};
 const relevant=issue.type==='book'?`Movimiento del día ${issue.day} sin registrar: ${issue.kind==='dispatch'?'salida':'ingreso'} de ${drugName(issue.drug)}. El libro requiere transcripción o rectificación.`:issue.type==='error'?'Irregularidad detectada en una atención anterior. El motivo específico consta en esta acta.':issue.type==='gap'?`El stock físico y digital no coincide para ${drugName(issue.drug)}.`:issue.type==='fakeDoctor'?'La identidad profesional consignada no figura en el registro SIS del juego.':'Sin observaciones. No hay motivo de sanción.';
 const title=finished?'FISCALIZACIÓN FINALIZADA':'ACTA DE INSPECCIÓN';
 return `${stage('inspection','FISCALIZACIÓN · SEREMI','Revisión de registros y antecedentes')}<section class="content"><div class="content-grid"><div class="paper"><h2>${title}</h2><p>${escapeText(issue.text||'Revisión de inventario y recetas.')}</p><p class="small">${relevant}</p>${finished&&result.goodMood?'<p class="small"><b>El fiscalizador anda de buen humor hoy:</b> toma nota, pero no cursa multa.</p>':''}${btn('▤ CONSULTAR RESPALDO','proof','cream')}</div><div class="dark-card"><h2>${finished?'RESULTADO REGISTRADO':'DECISIÓN'}</h2>${finished?`<p><b>${result.action==='rectify'?'Rectificación registrada.':issue.type==='clean'?'Fiscalización sin observaciones.':'Observación aceptada.'}</b></p><p>${result.fine?'Multa aplicada una sola vez: '+pesos(result.fine):'Sin multa en esta fiscalización.'}</p><p class="small">El acta ya está cerrada; no se pueden volver a aplicar faltas por el mismo expediente.</p>${btn('CONTINUAR AL CIERRE →','inspection-continue','green')}`:`${issue.type==='clean'?'':`<label class="inspection-consent" for="inspectionConsent"><input id="inspectionConsent" type="checkbox" ${consent?'checked':''}><span>Estoy de acuerdo con la fiscalización, asumo mi responsabilidad y me comprometo a que no se vuelva a repetir.</span></label>`}${btn('REGISTRAR RECTIFICACIÓN Y CERRAR','inspect-rectify','green',issue.proof?'':'disabled')}${btn(issue.type==='clean'?'CERRAR FISCALIZACIÓN':'ACEPTAR OBSERVACIÓN Y CERRAR','inspect-acknowledge','amber',issue.type==='clean'||consent?'':'disabled')}`}</div></div></section>`;
}
// 1.9.222 · Precarga en segundo plano de los sprites de los próximos pacientes (cuerpo + carnet).
const PRELOADED=new Set();
function preloadUpcomingPortraits(ahead=4){
 if(typeof Image==='undefined'||!game||!Array.isArray(game.patients))return;
 const start=Math.max(0,Number(game.patientIndex)||0);
 for(const p of game.patients.slice(start,start+ahead+1)){
  if(!p)continue;
  for(const mode of ['stage','id']){
   let html='';try{html=subjectPortrait(p,mode)||''}catch(e){continue}
   for(const m of html.matchAll(/src="([^"]+)"/g)){
    const url=m[1];if(PRELOADED.has(url))continue;PRELOADED.add(url);
    const im=new Image();im.decoding='async';im.src=url;
    if(im.decode)im.decode().catch(()=>{});
   }
  }
 }
}
function render(){if(!game){menuHtml();return;}if(game.moodAlertPending&&!ui.modal&&!game.gameOver&&!game.tutorial&&game.scene!=='welcome'&&game.scene!=='prologue'){ui.moodAlertWho=game.moodAlertPending;game.moodAlertPending=null;ui.modal='mood-alert'}if(game.mfTutorial&&!ui.modal){ui.modal='shop';ui.shopTab='ped'}if(game.scene==='welcome')ui.modal='start-choice';if(game.scene==='prologue')ui.modal='prologue';if(game.tutorial?.helpOpen)ui.modal='practice-help';if(game.tutorial?.outro>=0&&!game.tutorial.completed&&!game.tutorial.helpOpen)ui.modal='practice-outro';if(game.tutorial?.completed)ui.modal='practice-complete';activateDaySevenEnding();activateEndings();ensureDaySevenPatient();ensureSicolasPatient();maybeShowSisIntro();maybeShowIntro();if(game.pendingStrike&&!ui.modal&&!game.gameOver&&['counter','briefing','receive'].includes(game.scene))ui.modal='stock-strike';if(!ui.modal&&tacaPending())ui.modal='taca';switch(game.scene){case'welcome':case'prologue':wrap(stage('pharmacy','RECIPE, PLEASE','Antes de abrir'));break;case'briefing':wrap(briefingHtml());break;case'counter':wrap(counterHtml());break;case'inspect':wrap(inspectHtml());break;case'receive':wrap(receiveHtml());break;case'inspector':wrap(inspectionHtml());break;case'close':wrap(closeHtml());break;case'book':wrap(bookHtml());break;case'home':wrap(homeHtml());break;case'gameover':wrap(gameOverHtml());break;default:wrap(briefingHtml())}
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>setTimeout(()=>preloadUpcomingPortraits(),0));
 metaTick();
}
function pushReceipt(drug,qty,ref){if(qty<=0)return;if(DRUGS[drug]?.book){game.stock[drug]+=qty;game.receipts.push({day:game.day,drug,qty,ref,posted:false});}else{if(tracked(drug))game.stock[drug]+=qty;game.receiptsNormal.push({day:game.day,drug,qty,ref});} }
const BOX_PRICE=1500;
function afterReceiving(){const d0=game.delivery;let bill=game.pendingBill;game.pendingBill=null;
 if(bill==null&&d0?.regular)bill=unlocked('reposicion')?(d0.expected||0)*BOX_PRICE:0;
 if(!game.tutorial&&bill>0){game.dayPurchases=(game.dayPurchases||0)+bill;record(`Factura del proveedor ${d0.id}: ${pesos(bill)} (se paga con los gastos del día).`)}
 if(unlocked('mercafarma')){const nx=makeDelivery();if(nx){game.delivery=nx;game.inspectedPacks=[];game.boxOpened=false;game.scene='receive';save();render();return}}
 game.deliveryDone=true;game.delivery=null;game.inspectedPacks=[];game.boxOpened=false;
 if(eligibleInspection()){game.scene='inspector';game.inspectionIssue=getInspectionIssue();game.inspectionDone=false;game.inspectionResolutionLocked=false}else game.scene='close';save();render();}
function acceptDelivery(){let d=game.delivery;if(!d||!game.boxOpened)return;
 if(d.kind==='multi'&&Array.isArray(d.lines)){
  for(const row of d.lines)pushReceipt(row.drug,row.expected,d.id);
  record(`Guía mixta ${d.id} ingresada: ${d.lines.length} presentaciones y ${d.actual} cajas.`);
  toast('Recepción mixta registrada por presentación.');afterReceiving();return;
 }
 if(d.kind==='pickup'){const r=game.pendingCorrections.find(x=>x.id===d.ref);if(r){game.quarantine[r.drug]=Math.max(0,(game.quarantine[r.drug]||0)-r.amount);game.pendingCorrections=game.pendingCorrections.filter(x=>x!==r)}record(`Retiro documentado de ${d.actual} caja(s) sobrantes en cuarentena.`);toast('Retiro de excedente confirmado');afterReceiving();return}
 const plan=receivePlan(d);
 if(d.kind==='corrected'){
  pushReceipt(d.drug,d.actual,d.id);game.pendingCorrections=game.pendingCorrections.filter(x=>x.id!==d.ref);record(`Guía rectificatoria ${d.id}: +${d.actual} caja(s).`);toast('Rectificación recibida con guía propia');afterReceiving();return;
 }
 if(d.kind==='surplus'){
  pushReceipt(d.drug,d.expected,d.id);game.hidden[d.drug]=(game.hidden[d.drug]||0)+(d.actual-d.expected);
  record(`Sobrante de ${drugName(d.drug)} no informado: ${d.actual-d.expected} caja(s) fuera del inventario oficial.`);toast('El sobrante quedó sin informar. Hay riesgo de inventario.');
 }else if(d.kind==='correct'){
  pushReceipt(d.drug,d.expected,d.id);record(`Pedido ${d.id} ingresado sin diferencias.`);toast('Pedido aceptado');
 }else{
  pushReceipt(d.drug,d.expected,d.id);
  const gap=d.kind==='missing'?d.expected-d.actual:d.kind==='wrong'?d.expected:1;
  if(DRUGS[d.drug].book)game.inventoryGap[d.drug]=(game.inventoryGap[d.drug]||0)+gap;
  addProfessionalError({day:game.day,level:d.kind==='wrong'?'grave':'moderada',reviewReasons:[{missing:'receipt-missing',wrong:'receipt-wrong',damaged:'receipt-damaged'}[d.kind]||'receipt-inconsistent'],desc:`Recepción inconsistente ${d.id}: ${drugName(d.drug)}`,reported:false});
  record(`Recepción ${d.id} ingresada incorrectamente. Diferencia digital/física ${gap} caja(s).`);toast('Se ingresó una cantidad incorrecta; podría haber fiscalización.');
 }
 afterReceiving();
}
function reportDelivery(actual,type){let d=game.delivery;if(!d||!game.boxOpened)return;
 if(d.kind==='multi' && Array.isArray(d.lines)){
   addProfessionalError({day:game.day,level:'leve',reviewReasons:['receipt-unsubstantiated'],desc:`Se notificó una diferencia no sustentada de la guía ${d.id}.`,reported:false});
   for(const row of d.lines)pushReceipt(row.drug,row.expected,d.id);
   record(`Reporte no sustentado sobre guía mixta ${d.id}.`);
   ui.modal=null;afterReceiving();return;
 }
 if(!Number.isInteger(actual)||actual<0||actual>40){toast('Ingresa un número entero válido');return}
 if(!['missing','surplus','wrong','damaged'].includes(type)){toast('Selecciona el tipo de incidencia');return}
 if(type!==d.kind&&!(d.kind==='correct'||d.kind==='corrected')){
  addProfessionalError({day:game.day,level:'moderada',reviewReasons:['receipt-category'],desc:`Incidencia de guía ${d.id} clasificada incorrectamente.`,reported:false});
 }
 if(actual!==d.actual){addProfessionalError({day:game.day,level:'moderada',reviewReasons:['receipt-count'],desc:`Recuento incorrecto en guía ${d.id}.`,reported:false})}
 const plan=receivePlan(d);
 const good=(type===d.kind)?plan.good:Math.min(actual,d.expected);
 const held=Math.max(0,actual-good);
 if(good>0)pushReceipt(d.drug,good,d.id);
 game.pendingBill=d.regular&&unlocked('reposicion')?good*BOX_PRICE:0;
 if(held>0)game.quarantine[d.drug]=(game.quarantine[d.drug]||0)+held;
 if(d.kind==='missing'&&d.expected>d.actual)game.pendingCorrections.push({id:d.id,drug:d.drug,amount:d.expected-d.actual,due:game.day+1,mode:'deliver',laboratory:d.laboratory});
 if(d.kind==='surplus'&&d.actual>d.expected)game.pendingCorrections.push({id:d.id,drug:d.drug,amount:d.actual-d.expected,due:game.day+1,mode:'pickup',laboratory:d.laboratory});
 if(d.kind==='wrong')game.pendingCorrections.push({id:d.id,drug:d.drug,amount:d.expected,due:game.day+1,mode:'deliver',laboratory:d.laboratory});
 if(d.kind==='damaged')game.pendingCorrections.push({id:d.id,drug:d.drug,amount:1,due:game.day+1,mode:'deliver',laboratory:d.laboratory});
 record(`Diferencia reportada en guía ${d.id}: ${type}; ingresadas ${good} caja(s), cuarentena ${held}.`);
 ui.modal=null;toast('Reporte enviado. Stock actualizado solo con producto aceptado.');afterReceiving();
}
function nextPatient(){if(game.tutorial){advancePractice();return;}if(offerNeighborsOnce())return;game.patientIndex++;game.patientResult=null;game.patientVerified=false;game.idRequested=false;game.qrChecked=false;ui.inspectZoom=100;
 if(game.patientIndex>=game.patients.length){game.delivery=makeDelivery();if(!game.delivery){afterReceiving();return}game.scene='receive'}else game.scene='counter';save();render()}
function openReport(){let d=game.delivery;if(!d||!game.boxOpened)return;ui.modal='report';ui.reportCount=d.actual;ui.reportType='';render()}
function chooseDonVictor(donate){
 const patient=game.patients[game.patientIndex];
 if(game.scene!=='counter'||patient?.kind!=='donVictor'||patient.done||game.patientResult)return;
 if(donate&&game.cash<VICTOR_DONATION){toast('Necesitas $100 para darle.');return}
 if(donate)game.cash-=VICTOR_DONATION;
 const item=donate?CLEAN_CLOTH:DIRTY_CLOTH;
 const cloth={item,day:game.day,used:false};
 game.pendingGift=cloth;
 ui.modal='gift-reveal';
 patient.done=true;
 const message=donate?'Don Invictus te da las gracias. Antes de irse, te deja una tela limpia.':'Don Invictus se despide tranquilo y deja una tela sucia sobre el mesón.';
 game.patientResult={message,gift:item};
 record(donate?'Le diste $100 a Don Invictus. Te regaló una tela limpia.':'Don Invictus dejó una tela sucia en el mesón.');
 save();render();
}
function resolveSchoolCloth(buy){
 if(game.day!==8||game.scene!=='home'||game.schoolClothChoice)return;
 if(buy){
  if(game.cash<SCHOOL_CLOTH_PRICE){toast('Necesitas $10.000 para comprar la tela.');return}
  game.cash-=SCHOOL_CLOTH_PRICE;
  game.schoolClothChoice='bought';
  record('Compraste la tela para el trabajo de Charlitos por $10.000.');
 }else{
  const cloth=availableSchoolCloth();
  if(!cloth){toast('Necesitas una tela limpia de Don Invictus.');return}
  cloth.used=true;cloth.usedBy='Trabajo de Charlitos';cloth.usedOnDay=game.day;
  game.schoolClothChoice='donVictor';
  record('Charlitos usó la tela de Don Invictus para su trabajo.');
 }
 save();render();
}
function chooseBribe(accept){let p=game.patients[game.patientIndex];if(!p||p.kind!=='bribe')return;
 if(!accept){game.patientResult={message:'Rechazaste el soborno. No se realiza una dispensación ilegal.'};record('Oferta clandestina rechazada.');save();render();return}
 game.illegalCount++;game.undercover=!!p.undercover;game.hidden.clonazepam2=Math.max(0,(game.hidden.clonazepam2||0)-1);
 if(game.undercover){game.gameOver=true;game.scene='gameover';record('Final secreto: cliente encubierto; investigación y condena (ficción).');save();render();return}
 game.earnedIllegal+=50000;game.illegalToday+=50000;game.cash+=50000;changeMood('carlitos',-6,'Tensión en casa por la venta clandestina');changeMood('qf',-12,'Conflicto por la venta clandestina');addProfessionalError({day:game.day,level:'grave',reviewReasons:['unofficial-sale'],desc:'Dispensación clandestina de medicamento controlado.',reported:false});
 game.patientResult={message:'Recibiste $50.000 fuera del sistema. La operación ilegal podrá tener consecuencias profesionales y familiares posteriores.'};record('El protagonista aceptó una oferta clandestina.');save();render();
}
function applyCoupon(index){
 if(game.scene!=='home'||game.daySummary){toast('Puedes usar cupones solo antes de pagar los gastos familiares');return}
 const g=game.gifts?.[index];if(!g||g.used||g.effect!=='coupon'){toast('Cupón no disponible');return}
 if(game.couponUsedOnDay){toast('Solo un cupón puede aplicarse a este tratamiento');return}
 const pct=Math.max(1,Math.min(70,Number(g.pct)||0));const amount=Math.round(3000*pct/100);
 game.dayExpenses=Math.max(0,game.dayExpenses-amount);game.dayTreatmentCost=Math.max(0,(game.dayTreatmentCost??3000)-amount);g.used=true;game.couponUsedOnDay={pct,amount,index};
 record(`Cupón de ${pct}% aplicado al tratamiento de Charlitos. Ahorro: ${pesos(amount)}.`);save();ui.modal=null;render();toast(`Descuento de ${pct}% aplicado · Ahorras ${pesos(amount)}`)
}
function repayDebt(){if(game.scene!=='home'||game.debt<=0||game.cash<=0)return;const amount=Math.min(game.debt,game.cash);game.cash-=amount;game.debt-=amount;record(`Abono de deuda familiar: ${pesos(amount)}. Saldo de deuda ${pesos(game.debt)}.`);save();render();toast(`Deuda abonada: ${pesos(amount)}`)}
function homePay(defer){
 if(game.daySummary)return;
 let paid=0;if(!defer){paid=Math.max(0,Math.min(game.cash,game.dayExpenses));game.cash-=paid}
 const cost=game.dayTreatmentCost??3000;
 const treatmentCovered=cost===0 || (!defer && paid>=cost); // El tratamiento se prioriza frente a otros gastos.
 let remainder=game.dayExpenses-paid;game.debt+=remainder;
 if(game.couponUsedOnDay)game.couponUsedOnDay=null;
 if(!treatmentCovered){changeMood('carlitos',-18,'Tratamiento del día sin pagar');record('No alcanzó el dinero para pagar el tratamiento de Charlitos.');}
 if(remainder>0)changeMood('carlitos',defer?-5:-3,'Cuentas sin pagar y tensión en casa');
 game.insLapsed=null;
 if(game.dayInsFee>0&&remainder>0){const names=insuranceDueNames();if(game.insAlarm&&insuranceDue(game.insAlarm))game.insAlarm=0;if(game.insPolicy&&insuranceDue(game.insPolicy))game.insPolicy=0;game.insLapsed=names.join(' y ');record(`No pagaste la cuota: ${game.insLapsed} quedó sin vigencia.`)}
 game.daySummary={paid:remainder===0,deferred:remainder,total:game.dayExpenses,treatmentCovered};metaAfterPay();checkBankruptcy();
 record(`Gastos familiares: pagados ${pesos(paid)}, pendientes ${pesos(remainder)}. Tratamiento ${treatmentCovered?'cubierto':'pendiente'}.`);save();render();
}
function notifyAuthority(kind){
 const p=game.patients?.[game.patientIndex];
 if(!p||p.done||game.patientResult){toast('Esta atención ya fue resuelta.');return}
 if(!['police-bribe','police-id','police-illegal-practice','seremi-rx'].includes(kind))return;
 if(!practiceDecisionAllowed(kind==='seremi-rx'?'seremi':'police',kind,null))return;
 // Do not telegraph the correct choice while the player is deciding.
 const illegalPractice=kind==='police-illegal-practice'&&unauthorizedPrescriberCase(p);
 const fakeIssuerReport=kind==='police-illegal-practice'&&!unauthorizedPrescriberCase(p)&&isReportablePrescription(p);
 const success=illegalPractice||fakeIssuerReport||kind==='police-bribe'&&p.kind==='bribe'||kind==='police-id'&&isForgedIdentityCase(p)||kind==='seremi-rx'&&isReportablePrescription(p);
 // 1.9.222: una receta simple para un medicamento que exige cheque se considera FALSIFICADA (ya no hay advertencia previa).
 const chequeMismatch=false;
 const samePatientKey=p.catalogId!==undefined?'id:'+p.catalogId:'rut:'+p.rut;
 const repeat=chequeMismatch&&Number(game.chequeWarnings?.[samePatientKey]||0)>=1;
 const agency=kind==='seremi-rx'?'SEREMI':'POLICÍA';
 if(kind==='police-bribe' && p.kind==='bribe'){
  p.done=true;
  game.patientResult={message:'Se registró la denuncia por intento de soborno. La venta no se realizó.',decision:'police',correct:true,p};
  const report={day:game.day,patient:p.name,folio:'',reason:'Intento de soborno',agency,confirmed:true};
  game.policeReports.push(report);game.authorityReports.push(report);
  addNotice(`autoridad-${game.day}-${game.patientIndex}-soborno`,'AVISO A POLICÍA · SOBORNO','Oferta clandestina denunciada. No se dispensó el medicamento.','seguridad');
  record('Intento de soborno reportado a policía dentro del juego.');
 }else{
  finalizePatient(kind==='seremi-rx'?'seremi':'police',kind);
 }
 if(!game.patientResult)return;
 const stolenOutcome=kind==='seremi-rx'&&isStolenPrescription(p)&&game.patientResult.correct?ui.notifyOutcome:null;
 const sicolasDetained=kind==='seremi-rx'&&p.kind==='sicolasMuros'&&success;
 if(sicolasDetained){
  game.patientResult.detained=true;
  const reason='Derivación SEREMI · falsificación de receta con prescriptor inexistente';
  const report={day:game.day,patient:p.name,folio:p.folio,reason,agency:'POLICÍA',confirmed:true};
  game.policeReports.push(report);
  game.authorityReports.push(report);
  addNotice('sicolas-muros-detenido','POLICÍA · FALSIFICACIÓN DE RECETA','La denuncia de la receta de Clínica Kerito fue derivada a la policía. Sicolás Muros queda detenido.','seguridad');
  record('Sicolás Muros queda detenido por falsificación de receta.');
 }
 if(chequeMismatch){
   game.chequeWarnings[samePatientKey]=(game.chequeWarnings[samePatientKey]||0)+1;
   if(repeat){
     // Se detiene al personaje reincidente en la narrativa, no al jugador.
     game.patientResult.detained=true;
     const policeReferral={day:game.day,patient:p.name,folio:p.folio||'',reason:'Reincidencia de receta falsa tras advertencia SEREMI',agency:'POLICÍA',confirmed:true};
     game.policeReports.push(policeReferral);game.authorityReports.push(policeReferral);
     addNotice('cheque-reincidencia-'+game.day,'SEREMI · REINCIDENCIA',
       'Segunda receta blanca irregular presentada por el mismo paciente; caso derivado a la policía.', 'seremi');
     record('Reincidencia con receta blanca para medicamento de cheque: paciente derivado a la policía.');
   }else{
     // La primera notificación produce una advertencia, sin multa ni cárcel.
     const corrected=Math.random()<0.65;
     game.pendingChequeRevisit={due:game.day+1,corrected,patient:{...p}};
     addNotice('cheque-primer-aviso-'+samePatientKey,'SEREMI · PRIMERA ADVERTENCIA',
       'Se advirtió a '+p.name+' por presentar receta blanca cuando se exigía receta cheque. Podrá presentar un documento correcto.', 'seremi');
     record('Primera advertencia SEREMI por receta de formato incorrecto presentada por '+p.name+'.');
   }
 }
 if(p.kind==='tuguelFake'&&kind==='police-id'&&success){game.specialEvents.tuguelArrested=true;addNotice('tuguel-detenido','POLICÍA · DOCUMENTO FALSIFICADO','Tuguel Pagaba fue detenido tras presentar una identificación fabricada.','seguridad');}if(!game.gameOver)game.scene='counter'; // En casos ordinarios, proseguir atención.
 ui.notifyOutcome={kind,success,agency,warning:chequeMismatch&&!repeat,imprisoned:repeat,title:chequeMismatch?(repeat?'REINCIDENCIA · DETENCIÓN':'PRIMERA ADVERTENCIA · SEREMI'):success?(illegalPractice||(kind==='seremi-rx'&&p.kind==='fakeDoctor')?'DENUNCIA CONTRA EL PRESCRIPTOR':kind==='seremi-rx'?'ACTA DE SANCIÓN':'DETENIDO POR CARABINEROS'):'DENUNCIA RECIBIDA',description:chequeMismatch?(repeat?'Es la segunda denuncia comprobada de este paciente. SEREMI deriva el caso a policía y puedes continuar la jornada.':'SEREMI registra una primera advertencia sin multa. El paciente podrá volver con una receta cheque correcta.'):success?authorityStory(kind,p): 'La notificación quedó registrada, pero el expediente no acredita esta acusación. No se muestra detención ni multa.'};
 if(kind==='seremi-rx'&&(p.callRejected||electronicValidationFailed(p))&&!chequeMismatch&&!sicolasDetained){
  ui.notifyOutcome.callConfirmed=true;
  ui.notifyOutcome.title='AVISO REGISTRADO';
  ui.notifyOutcome.description=electronicValidationFailed(p)
   ?'SEREMI recibió el aviso por la receta electrónica falsa detectada por el verificador. Puedes continuar la jornada.'
   :'SEREMI recibió el aviso por la receta desconocida en la llamada. Puedes continuar la jornada.';
 }
 if(stolenOutcome)ui.notifyOutcome=stolenOutcome;
 if(fakeIssuerReport&&game.patientResult?.correct){
  const rep2={day:game.day,patient:p.name,folio:p.folio||'',reason:'Receta falsa · emisor inexistente (responde el paciente)',agency:'POLICÍA',confirmed:true};
  game.policeReports.push(rep2);game.authorityReports.push(rep2);
  game.patientResult.detained=true;
  ui.notifyOutcome.title='RECETA FALSA · RESPONDE EL PACIENTE';
  ui.notifyOutcome.description='El supuesto emisor no figura en ningún registro: no hay un profesional al cual detener. La denuncia se trata como receta falsa y la responsabilidad recae en el paciente.';
  record('Denuncia por ejercicio ilegal contra un emisor inexistente: se trató como receta falsa y respondió el paciente.');
 }
 if(illegalPractice&&game.patientResult.correct){
  const prescriber=prescriberNameOnPrescription(p);
  const podiatrist=p.kind==='podiatristRx';
  if(!podiatrist){
   game.patientResult.detainedPrescriber=prescriber;
   game.specialEvents.tmDetained=true;
  }
  game.correctedPrescriptionQueue.push({due:game.day+1,patient:{...p},prescriber:'Dra. Elisa Molina',
   quote:podiatrist||declaresTechnologistTitle(p)
    ?'Hola, volví. Me cobraron por una receta que no servía. Ahora me atendió una doctora y aquí está la receta nueva.'
    :'Hola, volví. El falso médico me estafó. Ahora me atendió una doctora de verdad y aquí está la receta nueva.'});
  if(podiatrist){
   ui.notifyOutcome.investigation=true;
   ui.notifyOutcome.title='PRESCRIPCIÓN DE ANTIBIÓTICO · AVISO REGISTRADO';
   ui.notifyOutcome.description='La policía recibe el aviso y abre una investigación sobre la emisora. La paciente volverá mañana con una receta nueva.';
  }else{
   ui.notifyOutcome.imprisoned=true;
   ui.notifyOutcome.detainedPrescriber=prescriber;
   ui.notifyOutcome.title=`${escapeText(prescriber.toUpperCase())} · DETENIDO`;
   ui.notifyOutcome.description=`La policía detiene a ${escapeText(prescriber)} por ejercicio ilegal de la profesión médica. La paciente volverá mañana con una receta nueva.`;
  }
 }
 if(sicolasDetained){
  ui.notifyOutcome.imprisoned=true;
  ui.notifyOutcome.title='SICOLÁS MUROS · DETENIDO';
  ui.notifyOutcome.description='SEREMI deriva el caso a Carabineros. Sicolás Muros, con la cara llena de tatuajes y ni una pizca de vergüenza, se despide con una sonrisa: «Nos vemos pronto, químico».';
 }
 if(p.kind==='tuguelFake'&&success&&kind==='police-id'){ui.notifyOutcome.title='TUGUEL PAGABA · DETENIDO';ui.notifyOutcome.description='La policía recibe la denuncia de la identificación falsificada. Tuguel se va esposado, saludando como si fuera un desfile: «¡Esto es un error, papito! ¡Díganle a mi mamá que estoy bien!». El químico farmacéutico continúa su jornada.';ui.notifyOutcome.imprisoned=true;}ui.modal='notify-animation';save();render();
 if(success&&!game.tutorial&&(game.patientResult?.detained||String(kind).startsWith('police'))&&unlocked('mercafarma')){
  let msg='';
  const win=strikeWindow();
  if(win.length){const last=win[win.length-1],k=game.stockStrikes.lastIndexOf(last);if(k>=0)game.stockStrikes.splice(k,1);msg=' La SEREMI valora tu colaboración y perdona un strike de stock.';record('La SEREMI perdonó un strike de stock por colaborar con la policía.')}
  else{const bonus=10000;game.cash+=bonus;msg=` La SEREMI te entrega una gratificación de ${pesos(bonus)} por colaborar.`;record(`Gratificación de la SEREMI por colaborar con la policía: ${pesos(bonus)}.`)}
  if(ui.notifyOutcome&&ui.notifyOutcome.description)ui.notifyOutcome.description+=msg;
 }
}
const BOOK_ORIGINS=['briefing','counter','inspect','receive','inspector','close','home','gameover'];
function bookDestination(state){
 if(BOOK_ORIGINS.includes(state.bookReturnScene))return state.bookReturnScene;
 if(state.gameOver)return 'gameover';
 if(state.dayPay)return 'home';
 if(state.patientIndex<state.patients.length)return 'counter';
 if(!state.deliveryDone)return 'receive';
 if(state.inspectionIssue&&!state.inspectionDone)return 'inspector';
 return 'close';
}
function leaveBook(){
 if(game.scene!=='book')return;
 const destination=bookDestination(game);
 game.bookReturnScene=null;
 goScene(destination);
}
function goScene(scene){game.scene=scene;save();render()}
function handleAction(action,target){if(action==='new'){startNew();return}
 if(action==='continue'){game=load()||newState();if(!game.patients?.length&&!game.tutorial&&!['welcome','prologue'].includes(game.scene))prepareDay();ui.modal=game.pendingGift?'gift-reveal':null;render();return}
 if(action==='go-menu'){ui.modal=null;game=null;menuHtml();return}
 if(action==='menu'){if(game?.gameOverReason==='day-seven-false-prescription'){ui.modal=null;game=null;menuHtml();return}ui.modal='menu';render();return}
 if(action==='toggle-top'){ui.topOpen=!ui.topOpen;render();return}
 if(action==='audio-all'){const on=!(ui.soundEnabled||ui.musicEnabled);ui.soundEnabled=on;setMusicEnabled(on);render();if(on)soundEffect('good');return}
 if(action==='toggle-sound'){ui.soundEnabled=!ui.soundEnabled;render();if(ui.soundEnabled)soundEffect('good');return}
 if(action==='toggle-music'){setMusicEnabled(!ui.musicEnabled);render();if(ui.soundEnabled)soundEffect('good');return}
 if(action==='notice-ok'){meta().noticeSeen=true;metaSave();ui.modal=null;game?render():menuHtml();return}
 if(action==='album'||action==='achievements'||action==='audio'||action==='about'){ui.modal=action;ui.topOpen=false;game?render():menuHtml();return}
 if(action==='album-open'){ui.albumCard=target.dataset.id;ui.modal='album-card';const mm=meta();if(mm.fresh[ui.albumCard]){delete mm.fresh[ui.albumCard];metaSave()}game?render():menuHtml();return}
 if(action==='album-back'){ui.modal='album';game?render():menuHtml();return}
 if(action==='meta-close'){ui.modal=null;game?render():menuHtml();return}
 if(!game)return;
 if(action==='day-summary'){ui.dsDetail=null;ui.modal='day-summary';render();return}
 if(action==='security'){ui.modal='security';render();return}
 if(action==='insurance'){ui.modal='insurance';render();return}
 if(action==='safe'){ui.modal='safe';render();return}
 if(action==='safe-buy'){buySafe();return}
 if(action==='safe-move'){safeMove(target.dataset.dir,target.dataset.amount??safeAmountFromInput());return}
 if(action==='repairs'){ui.modal='repairs';render();return}
 if(action==='repair'){repairItem(target.dataset.kind);return}
 if(action==='ins-buy'){buyInsurance(target.dataset.kind);return}
 if(action==='ins-cancel'){cancelInsurance(target.dataset.kind);return}
 if(action==='robbery-report'){reportRobbery();return}
 if(action==='choose-practice'){chooseOpening('practice');return;}
 if(action==='choose-campaign'){chooseOpening('campaign');return;}
 if(action==='prologue-next'){nextPrologue();return;}
 if(action==='prologue-back'&&game.scene==='prologue'){game.onboarding.step=Math.max(0,game.onboarding.step-1);save();render();return;}
 if(action==='practice-dismiss'&&game.tutorial){const t=game.tutorial;t.helpOpen=false;t.feedback=null;ui.modal=null;if(t.tourPending&&game.patientIndex===0){t.tourPending=false;t.tour=0}save();render();return;}
 if(action==='coach-next'&&game.tutorial){const t=game.tutorial,i=Number(target?.closest?.('.coach-bubble')?.dataset.idx||0);if(t.tour>=0){t.tour=i+1>=PRACTICE_TOUR.length?-1:i+1;if(t.tour<0)t.hint=-1}else t.hint=i+1;save();render();return;}
 if(action==='coach-skip'&&game.tutorial){if(game.tutorial.tour>=0)game.tutorial.tour=-1;game.tutorial.hint=-1;save();render();return;}
 if(action==='practice-skip'&&game.tutorial&&!game.tutorial.closing){const p=game.patients[game.patientIndex];if(p&&!p.done){p.done=true;game.patientResult='skip';advancePractice();}return;}
 if(action==='practice-outro-next'&&game.tutorial){const t=game.tutorial;if(t.outro+1>=PRACTICE_OUTRO.length){t.outro=-1;t.completed=true;persistPractice();ui.modal='practice-complete'}else t.outro++;save();render();return;}
 if(action==='practice-outro-back'&&game.tutorial){game.tutorial.outro=Math.max(0,game.tutorial.outro-1);save();render();return;}
 if(action==='practice-repeat'&&game.tutorial){persistPractice();startPractice(game.tutorial.returnState,[target.dataset.topic]);return;}
 if(action==='practice-help'&&game.tutorial){game.tutorial.helpOpen=true;ui.modal='practice-help';render();return;}
 if(action==='practice-finish'&&game.tutorial?.completed){finishPractice();return;}
 if(action==='practice-exit'&&game.tutorial){finishPractice();return;}
 if(action==='practice-replay'&&!game.tutorial){startPractice(JSON.parse(JSON.stringify(game)),target?.dataset?.topic?[target.dataset.topic]:null);return;}
 if(game.gameOverReason==='day-seven-false-prescription'){
  if(action==='day-seven-notice'){game.daySevenConsequence.noticeSeen=true;save();render();return;}
  if(action==='day-seven-credits'){game.daySevenConsequence.creditsShown=true;save();render();return;}
  if(!['close-modal','confirm-new','save','history'].includes(action))return;
 }
 if(game.gameOverReason==='tragedia'){
  if(action==='tragedy-continue'){game.tragedyConsequence.step=1;save();render();return;}
 }
 if(action==='taca-choice'){tacaChoose(target.dataset.choice);return;}
 if(action==='taca-close'){tacaClose();return;}
 if(action==='intro-ok'){ui.modal=null;save();render();return}
 if(action==='strike-ok'){game.pendingStrike=null;ui.modal=null;save();render();return}
 if(action==='sis-intro-ok'){ui.modal=null;save();render();return}
 if(action==='year-end-ok'){ui.modal=null;save();render();return}
 if(action==='sis-tutorial'&&game&&!game.tutorial&&!game.mfTutorial){startPractice(JSON.parse(JSON.stringify(game)),['sis']);return}
 if(action==='mf-tutorial'&&game&&!game.tutorial&&!game.mfTutorial){startMfTutorial();return}
 if(game?.mfTutorial&&(action==='close-modal'||action==='mf-guide-end')){finishMfTutorial(action==='mf-guide-end');return}
 if(action==='mf-guide-next'&&game?.mfTutorial){game.mfTutorial.step++;render();return}
 if(action==='close-modal'){if(ui.modal==='gift-reveal'){toast('Elige guardar o no guardar el regalo.');return}if(ui.modal==='fingerprint'&&game?.tutorial&&practiceStep()?.key==='fakeid'&&game.patients[game.patientIndex]?.identityScan==='mismatch')game.tutorial.hint=2;ui.modal=null;render();return}
 if(action==='confirm-new'){ui.modal='confirm-new';render();return}
 if(action==='save'){save();ui.modal=null;render();toast('Partida guardada');return}
 if(action==='calendar'){ui.modal='calendar';render();return}
 if(action==='manual'){ui.modal='manual';render();return}
 if(action==='catalog'){ui.manual='MEDICAMENTOS';ui.modal='manual';render();return}
 if(action==='manual-tab'){ui.manual=target.dataset.tab;
  if(ui.manual==='SOBRE LOS DATOS'){ui.cheatClicks=(ui.cheatClicks||0)+1;if(ui.cheatClicks>=CHEAT_CLICKS){ui.cheatClicks=0;ui.cheatMsg='';ui.cheatInput='';ui.modal='cheats';try{meta().cheatsUnlocked=true;metaSave()}catch(e){}}}else ui.cheatClicks=0;
  render();return}
 if(action==='shop'){if(unlocked('shop')){ui.shopTab='up';ui.modal='shop';render()}return}
 if(action==='shop-tab'){ui.shopTab=target.dataset.tab;render();return}
 if(action==='mf-add'||action==='mf-sub'){const sc=()=>typeof document!=='undefined'?document.querySelector('.shop-modal'):null;const top=sc()?.scrollTop||0,ov=sc()?.closest('.overlay'),otop=ov?.scrollTop||0;mfAdd(target.dataset.id,action==='mf-add'?1:-1);render();const m=sc();if(m){m.scrollTop=top;const o2=m.closest('.overlay');if(o2)o2.scrollTop=otop}return}
 if(action==='mf-group'){ui.mfGroup=target.dataset.g;render();return}
 if(action==='mf-suggest'){const n=mfSuggest();toast(n?`Agregué ${n} producto(s) a tu pedido.`:'No hay nada que agregar.');render();return}
 if(action==='mf-search'){const v=typeof document!=='undefined'?document.getElementById('mf-search')?.value:null;if(v!=null)ui.mfQuery=v;render();return}
 if(action==='mf-clear'){game.mfCart={};save();render();return}
 if(action==='mf-checkout'){mfCheckout();return}
 if(action==='no-delivery'){afterReceiving();return}
 if(action==='shop-buy'){shopBuy(target.dataset.kind,target.dataset.id);return}
 if(action==='dni-open'){ui.dniIndex=0;ui.modal='dni-gallery';render();return}
 if(action==='dni-close'){ui.modal='manual';render();return}
 if(action==='dni-prev'||action==='dni-next'){ui.dniIndex=(ui.dniIndex||0)+(action==='dni-next'?1:-1);render();return}
 if(action==='cheats-open'){ui.cheatMsg='';ui.cheatInput='';ui.modal='cheats';render();return}
 if(action==='cheat-submit'){const v=(typeof document!=='undefined'&&document.getElementById('cheat-code')?.value)??ui.cheatInput??'';ui.cheatMsg=applyCheat(v);ui.cheatInput='';render();return}
 if(action==='book'){
  if(game.scene==='book')return;
  game.bookReturnScene=game.scene;
  ui.modal=null;goScene('book');return;
 }
 if(action==='back-book'||action==='book-counter'){leaveBook();return;}
 if(action==='history'){ui.modal='history';render();return}
 if(action==='gifts'){ui.modal='gifts';render();return}
 if(action==='once-home'||action==='once-share'){chooseNeighborsOnce(action==='once-home'?'home':'share');return}
 if(action==='once-close'){closeNeighborsOnce();return}
 if(action==='keep-gift'){acceptPendingGift(false);return}
 if(action==='gift-inventory'){acceptPendingGift(true);return}
 if(action==='decline-gift'){declinePendingGift();return}
 if(action==='accept-card'){acceptPendingGift(false);return}
 if(action==='ds-detail'){const i=Number(target.dataset.i);ui.dsDetail=ui.dsDetail===i?null:i;render();return}
 if(action==='apply-coupon'){applyCoupon(Number(target.dataset.index));return}
 if(action==='use-clover'){const g=game.gifts?.[Number(target.dataset.index)];if(!g||g.used||g.effect!=='clover')return;if((game.cloverUntil||0)>=game.day){toast('Ya hay un trébol activo.');return}g.used=true;g.usedBy='USADO';g.usedOnDay=game.day;game.cloverFrom=game.day+1;game.cloverUntil=game.day+CLOVER_DAYS;record(`Usaste un trébol de 4 hojas: más personajes especiales durante ${CLOVER_DAYS} jornadas.`);save();render();toast('Trébol activo: jornadas '+game.cloverFrom+' a '+game.cloverUntil);return}
 if(action==='eat-sweet'){useSweet(Number(target.dataset.index),'qf');return}
 if(action==='give-sweet'){useSweet(Number(target.dataset.index),'carlitos');return}
 if(action==='wash-school-cloth'){washSchoolCloth(Number(target.dataset.index));return}
 if(action==='sell-gift'){sellGift(Number(target.dataset.index));return}
 if(action==='discard-gift'){discardGift(Number(target.dataset.index));return}
 if(action==='keep-paper'){finalizePatient('keep-paper');return}
 if(action==='phone'){if(!phoneBroken())game.notifications.forEach(n=>n.seen=true);ui.notificationFilter='Todos';ui.modal='phone';save();render();return}
 if(action==='phone-filter'){ui.notificationFilter=target.dataset.filter;render();return}
 if(action==='verify-identity'){
  const p=game.patients?.[game.patientIndex];
  if(!p||p.done||isPaperEvent(p)||p.kind==='bribe'||p.kind==='donVictor'||p.kind==='carabineros'){toast('Necesitas una atención y una cédula para comparar.');return}
  if(!canShowPatientId(p)){toast(p.noDocument?'El paciente no trae DNI; no hay huella que comparar.':'Solicita la cédula antes de comprobar la huella.');return}
  ui.fingerprintPhase=p.identityScan?'result':'ready';
  ui.fingerprintSubject=p.folio;
  ui.modal='fingerprint';render();return;
 }
 if(action==='scan-fingerprint'){
  const p=game.patients?.[game.patientIndex];
  if(ui.modal!=='fingerprint'||ui.fingerprintPhase!=='ready'||!p||p.done||p.identityScan)return;
  ui.fingerprintPhase='scanning';ui.fingerprintSubject=p.folio;render();
  const subject=p;
  setTimeout(()=>{
    if(ui.modal!=='fingerprint'||ui.fingerprintPhase!=='scanning'||game?.patients?.[game.patientIndex]!==subject)return;
    subject.identityScan=identityFingerprintMatches(subject)?'match':'mismatch';
    subject.identityScanDay=game.day;
    ui.fingerprintPhase='result';
    if(game.tutorial&&practiceStep()?.key==='fakeid'&&subject.identityScan==='mismatch'){game.tutorial.hint=2;game.tutorial.tour=-1}
    record('Lector de huella: '+(subject.identityScan==='match'?'identidad coincidente':'discrepancia de identidad')+' para '+subject.name+'.');
    save();render();
    if(ui.soundEnabled)soundEffect(subject.identityScan==='match'?'good':'alert');
  },1300);
  return;
 }
 if(action==='sis'){if(game.repairs?.pc){toast('El computador está descompuesto: no hay registro SIS hasta repararlo.');return}if(!sisAvailable()){toast(`Registro SIS disponible desde el día ${SIS_UNLOCK_DAY}`);return}if(!sisUsable()){toast('El registro SIS se consulta con un paciente en el mostrador.');return}ui.modal='sis';render();return}
 if(action==='sis-check'){const p=game.patients[game.patientIndex];if(sisAvailable()&&p&&!isPaperEvent(p)&&p.kind!=='bribe'){game.sisChecks[p.folio]=true;if(game.tutorial&&['sis','sisok'].includes(practiceStep()?.key))game.tutorial.hint=3;record(`Consulta SIS de ${p.prescriber}: ${({match:'datos coincidentes',typo:'RUT mal escrito',unknown:'prescriptor inexistente',mismatch:'nombre y RUT no corresponden','signature-mismatch':'firma discordante',incomplete:'datos incompletos'})[sisPrescriptionStatus(p).status]}.`);save();render()}return}
 if(action==='go-counter'){goScene('counter');return}
 if(action==='request-id'){const p=game.patients[game.patientIndex];if(!p||p.done)return;if(p.noDocument){game.idRequested=true;record('Se solicitó identificación a '+p.name+', pero el paciente confirmó que no porta documento.');toast('El paciente no trae su documento de identidad.');save();render();return}if(isPaperEvent(p)){if(!['chinese','clubNocturno'].includes(p.kind)){toast('Este visitante no trae cédula');return}game.idRequested=true;record(p.kind==='clubNocturno'?'El visitante mostró un huevo con una corona tallada.':'El visitante mostró su tablilla china con retrato grabado.');save();render();return}game.idRequested=true;record('Documento de identidad solicitado.');save();render();return}
 if(action==='translate-paper'){const p=game.patients?.[game.patientIndex];if(p?.kind==='chinese'){ui.modal='translate-paper';render()}return}
 if(action==='destroy-used-qr'){resolveUsedElectronicRecipe('destroy');return}
 if(action==='return-used-qr'){resolveUsedElectronicRecipe('return');return}
 if(action==='show-used-qr'){const p=game.patients?.[game.patientIndex];if(p&&!p.done&&p.qrValidation==='dispensed'){ui.modal='qr-used';render()}return}
 if(action==='verify-qr'){
  const p=game.patients?.[game.patientIndex];
  if(!p||p.done||p.rxType!=='ELECTRÓNICA'||game.scene!=='counter')return;
  if(p.callRejected){toast('Receta falsa confirmada por llamada. Avisa a SEREMI.');return;}
  if(!p.qrValidation&&rxIsExpired(p)){
   p.qrValidation='expired';p.qrExpiredNote=`Receta vencida: emitida el ${p.rxDate}, vigente por ${rxValidityLabel(p)}.`;game.qrChecked=false;
   record(`Verificador electrónico: código rechazado · ${p.qrExpiredNote}`);
   save();render();toast('Código rechazado: la receta electrónica está vencida.');return;
  }
  const issue=electronicPrescriptionIntegrityIssue(p);
  if(issue&&['valid',null,undefined].includes(p.qrValidation)){
   flagElectronicPrescriptionFraud(p,issue);
   game.qrChecked=false;
   record(`Verificador electrónico: receta falsa · folio ${p.folio} · ${issue}`);
   save();render();toast('Receta electrónica no válida. Revisa el resultado del verificador.');return;
  }
  if(p.qrValidation){
   if(p.qrValidation==='dispensed'){ui.modal='qr-used';render();return;}
   toast(p.qrValidation==='valid'?'Código ya validado.':p.qrValidation==='expired'?'Receta vencida. Devuélvela indicando el motivo.':electronicValidationFailed(p)?'Receta falsa. Decide cómo proceder en Notificar o retener.':'Código no válido. Decide cómo proceder en Notificar o retener.');return;
  }
  const alreadyUsed=electronicUseRecord(p);
  if(alreadyUsed){
   p.qrValidation='dispensed';game.qrChecked=false;
   ui.modal='qr-used';
   record(`Verificador electrónico: receta folio ${p.folio} ya despachada. Se requiere decidir si destruir o devolver la copia.`);
   save();render();
   if(ui.soundEnabled)soundEffect('alert');
   return;
  }
  const fail=!game.tutorial&&Math.random()<0.15;
  game.qrChecked=!fail;
  if(fail){
    flagElectronicPrescriptionFraud(p,'El código electrónico no pudo ser validado.');
    p.qrReported=false;
    record(`Validación electrónica fallida: receta falsa de ${p.name}, folio ${p.folio}. Decisión del jugador pendiente.`);
    save();render();toast('Receta electrónica falsa. Decide cómo proceder en Notificar o retener.');
  }else{p.qrValidation='valid';record('Validación electrónica correcta para '+p.name+'.');toast('Código electrónico validado correctamente.');save();render();}
  return;
 }
 if(action==='inspect'){
  ui.inspectZoom=100;
  if(game.tutorial){const k=practiceStep()?.key;if((k==='sis'||k==='sisok'||k==='call')&&game.tutorial.hint<2)game.tutorial.hint=2;}
  goScene('inspect');
  if(window.matchMedia?.('(max-width: 740px), (pointer: coarse)').matches)
   document.getElementById('document-review')?.scrollIntoView?.({block:'start'});
  return;
 }
 if(action==='back-counter'){goScene('counter');return}
 if(action==='zoom-out'){ui.inspectZoom=Math.max(75,ui.inspectZoom-25);render();return}
 if(action==='zoom-in'){ui.inspectZoom=Math.min(175,ui.inspectZoom+25);render();return}
 if(action==='compare'&&game.scene==='inspect'){ui.modal='compare-documents';render();return}
 if(action==='call-doctor'){callPrescriptionOffice(game.patients[game.patientIndex]);return}
 if(action==='dispense'){finalizePatient('dispense');return}
 if(action==='return'){
  const p=game.patients[game.patientIndex];
  if(!p||p.done)return;
  if(isPaperEvent(p)||p.qrValidation==='dispensed'||p.qrValidation==='invalid'){finalizePatient('return');return}
  ui.modal='return-reason';ui.returnCategory=0;ui.returnReason=null;render();return;
 }
 if(action==='return-category'&&ui.modal==='return-reason'){
  const index=Number(target.dataset.index);
  if(!RETURN_REASON_GROUPS[index])return;
  ui.returnCategory=index;render();
  app.querySelector?.(`[data-action="return-category"][data-index="${index}"]`)?.focus();return;
 }
 if(action==='select-return-reason'&&ui.modal==='return-reason'){
  const reason=target.dataset.reason;
  if(!RETURN_REASON_GROUPS[ui.returnCategory][1].includes(reason))return;
  ui.returnReason=reason;render();
  app.querySelector?.(`[data-action="select-return-reason"][data-reason="${reason}"]`)?.focus();return;
 }
 if(action==='confirm-return-reason'){
  if(ui.modal!=='return-reason')return;
  const reason=ui.returnReason;
  if(!Object.prototype.hasOwnProperty.call(RETURN_REASONS,reason)){toast('Selecciona un motivo para confirmar.');return}
  ui.modal=null;
  finalizePatient('return',null,reason);return;
 }
 if(action==='notify'||action==='retain'){if(!['counter','inspect'].includes(game.scene)||game.patientResult){toast('Primero inicia una atención que no esté resuelta.');return}ui.modal='notify';render();return}
 if(['notify-police-bribe','notify-police-id','notify-police-illegal-practice','notify-seremi-rx'].includes(action)){notifyAuthority(action.slice(7));return}
 if(action==='notify-animation-done'){ui.notifyOutcome=null;ui.modal=game.gameOver?null:game.pendingGift?'gift-reveal':null;save();render();return}
 if(action==='report-police'){ui.modal='notify';render();return}
 if(action==='confirm-police'){notifyAuthority('police-id');return}
 if(action==='retain-unreported'&&ui.modal==='notify'){
  const p=game.patients[game.patientIndex];
  if(!p?.folio||isPaperEvent(p)||p.done||p.qrValidation==='dispensed')return;
  ui.modal=null;finalizePatient('retain','retain-unreported');return;
 }
 if(action==='next-patient'){nextPatient();return}
 if(action==='greet-carabineros'){greetCarabineros(target?.dataset?.greet);return}
 if(action==='give-don-victor'){chooseDonVictor(true);return}
 if(action==='decline-don-victor'){chooseDonVictor(false);return}
 if(action==='reject-bribe'){chooseBribe(false);return}
 if(action==='accept-bribe'){chooseBribe(true);return}
 if(action==='open-box'){
  if(ui.openingBox)return;
  ui.openingBox=true;
  const button=target.closest('.shipping-box')||target;
  button.classList.add('box-opening');button.disabled=true;
  setTimeout(()=>{game.boxOpened=true;game.inspectedPacks=[];ui.openingBox=false;save();render()},560);
  return;
 }
 if(action==='inspect-pack'){let i=Number(target.dataset.pack);if(!game.inspectedPacks.includes(i))game.inspectedPacks.push(i);toast('Envase inspeccionado');save();render();return}
 if(action==='inspect-rectify'){inspectDecision('rectify');return}
 if(action==='inspect-acknowledge'){
  if(game.inspectionIssue?.type==='clean'||document.getElementById('inspectionConsent')?.checked)inspectDecision('acknowledge');
  return;
 }
 if(action==='inspection-continue'){if(game.scene==='inspector'&&game.inspectionDone){ui.modal=null;goScene('close');}return}
 if(action==='accept-order'){acceptDelivery();return}
 if(action==='report-order'){openReport();return}
 if(action==='confirm-report'){const el=document.getElementById('actualCount'),sel=document.getElementById('reportKind');reportDelivery(Number(el.value),sel.value);return}
 if(action==='back-receive'){toast('Termina la recepción para continuar la jornada.');return}
 if(action==='show-proof'||action==='proof'){ui.modal='proof';render();return}
 if(action==='rectify'){if(game.inspectionIssue?.proof)inspectDecision('rectify');return}
 if(action==='acknowledge'){inspectDecision('acknowledge');return}
 if(action==='go-close'){if(game.deliveryDone&&(!game.inspectionIssue||game.inspectionDone))goScene('close');return}
 if(action==='post-backlog'){const n=postHistoricalBacklog();toast(`Asientos atrasados regularizados: ${n}`);render();return}
 if(action==='post-dispatch'){let n=postMovements(game.day,'dispatch');toast(`Despachos registrados: ${n} presentación(es).`);render();return}
 if(action==='post-receipt'){let n=postMovements(game.day,'receipt');toast(`Ingresos registrados: ${n} presentación(es).`);render();return}
 if(action==='buy-school-cloth'){resolveSchoolCloth(true);return}
 if(action==='use-school-cloth'){resolveSchoolCloth(false);return}
 if(action==='book-warn-go'){ui.modal=null;handleAction('book',{dataset:{}});return}
 if(action==='book-warn-close'){ui.modal=null;closeDayGoHome();return}
 if(action==='go-home'){if(game.scene==='close'&&game.deliveryDone&&(!game.inspectionIssue||game.inspectionDone)){if(bookBirdDue()){if(game.day>=6)game.birdDead=true;if(game.day===2)game.birdMet=true;ui.modal='book-warning';render();return}closeDayGoHome()}return}
 if(action==='repay-debt'){repayDebt();return}
 if(action==='pay-expenses'){homePay(false);return}
 if(action==='defer-expenses'){homePay(true);return}
 if(action==='next-day'){if(game.scene==='home'&&game.daySummary&&!tacaPending())beginNextDay();return}
}
app.addEventListener('click',e=>{let el=e.target.closest('[data-action]');if(!el||el.disabled)return;
 if(renderedModal&&el.matches&&!el.closest('.overlay'))return;
 e.preventDefault();
 const action=el.dataset.action;
 if(ui.soundEnabled && !['toggle-sound','toggle-music','audio-all'].includes(action)){
  const audioActions={
    'open-box':'box','inspect-pack':'paper','accept-order':'cash','report-order':'alert','confirm-report':'stamp',
    'post-dispatch':'stamp','post-receipt':'stamp','post-backlog':'stamp','sell-gift':'cash','eat-sweet':'good',
    'give-don-victor':'cash','greet-carabineros':'bell','wash-school-cloth':'paper','buy-school-cloth':'cash','use-school-cloth':'good',
    'give-sweet':'good','apply-coupon':'cash','discard-gift':'paper','keep-gift':'good','accept-card':'good','decline-gift':'reject',
    'return':'reject','retain':'stamp','notify':'bell','notify-police-bribe':'alert','notify-police-id':'alert','notify-police-illegal-practice':'alert',
    'notify-seremi-rx':'alert','request-id':'paper','verify-identity':'finger','compare':'paper',
    'dispense':'cash','verify-qr':'good','sis-check':'bell','call-doctor':'bell',
    'next-patient':'footsteps','go-counter':'footsteps','next-day':'page','go-home':'hospital',
    'pay-expenses':'cash','defer-expenses':'reject','inspect':'page','back-counter':'page',
    'book':'page','back-book':'page','manual':'page','phone':'bell','gifts':'page','calendar':'page',
    'open-report':'page','retain-unreported':'stamp','inspect-rectify':'good','inspect-acknowledge':'stamp',
    'new':'bell','continue':'bell','save':'good','menu':'page'};
  soundEffect(audioActions[action]||'tap');
 }
 clickedAction=el;
 try{handleAction(action,el);}finally{clickedAction=null;}
});
let volPreviewAt=0;
app.addEventListener('input',e=>{if(e.target?.id==='safe-amount'){ui.safeAmount=e.target.value;return}
 if(e.target?.id==='cheat-code'){ui.cheatInput=e.target.value;return}
 if(e.target?.id==='mf-search'){ui.mfQuery=e.target.value;return}
 const r=e.target?.closest?.('[data-volume]');if(!r)return;
 const kind=r.dataset.volume,v=Number(r.value);setAudioLevel(kind,v);
 const o=document.getElementById('vol-'+kind+'-out');if(o)o.textContent=v+' %';
 r.setAttribute('aria-valuetext',v+' %');
 // Mover una barra activa ese canal si estaba apagado, para que se oiga el cambio.
 if(v>0){
  if(kind==='sfx'&&!ui.soundEnabled)ui.soundEnabled=true;
 }
 const now=Date.now();
 if(kind==='sfx'&&ui.soundEnabled&&v>0&&now-volPreviewAt>140){volPreviewAt=now;soundEffect('good')}
});
// Safari solo deja iniciar audio dentro de un gesto real (clic, toque, tecla): se desbloquea al tocar la barra.
const unlockAudio=e=>{
 const r=e.target?.closest?.('[data-volume]');if(!r)return;
 ensureAudio();
 if(e.type==='pointerdown'||e.type==='touchstart')return;
 const v=Number(r.value);
 if(r.dataset.volume==='music'&&v>0&&!ui.musicEnabled){setMusicEnabled(true);render()}
};
for(const t of ['pointerdown','touchstart','pointerup','touchend','keyup'])app.addEventListener(t,unlockAudio,{passive:true});
app.addEventListener('change',e=>{
 const r=e.target?.closest?.('[data-volume]');
 if(r){render();return}

 if(e.target.id==='drugSelector'){ui.selectedDrug=e.target.value;render();}
 if(e.target.id==='inspectionConsent'){
  const accept=app.querySelector('[data-action="inspect-acknowledge"]');
  ui.inspectionConsent=e.target.checked?game.inspectionIssue:null;
  accept.disabled=!e.target.checked;
 }
});
document.addEventListener('focusin',event=>{
 if(!renderedModal)return;
 const dialog=app.querySelector('.overlay .modal');
 if(dialog?.matches?.('.modal')&&!dialog.contains(event.target))dialog.focus({preventScroll:true});
});
document.addEventListener('keydown',event=>{
 if(game&&ui.modal==='dni-gallery'&&(event.key==='ArrowLeft'||event.key==='ArrowRight'||event.key==='Escape')){event.preventDefault();if(event.key==='Escape')ui.modal='manual';else ui.dniIndex=(ui.dniIndex||0)+(event.key==='ArrowRight'?1:-1);render();return}
 if(game&&ui.modal==='shop'&&event.key==='Enter'&&event.target?.id==='mf-search'){event.preventDefault();handleAction('mf-search',{dataset:{}});return}
 if(game&&ui.modal==='cheats'&&event.key==='Enter'&&event.target?.id==='cheat-code'){event.preventDefault();handleAction('cheat-submit',{dataset:{}});return}
 if(!game){if(event.key==='Escape'&&META_MODALS.includes(ui.modal)&&ui.modal!=='notice'){event.preventDefault();ui.modal=null;menuHtml();}return;}
 if(event.key==='Tab'&&renderedModal){trapModalTab(event);return;}
 if(event.key==='Escape'){
  if(ui.modal==='taca'){event.preventDefault();tacaClose();return;}
  if(ui.modal){
   if(ui.modal==='gift-reveal'||(ui.modal==='fingerprint'&&ui.fingerprintPhase==='scanning'))return;
   event.preventDefault();if(game.mfTutorial){finishMfTutorial(false);return}ui.modal=null;render();
  }else if(game.scene==='inspect')goScene('counter');
  else if(game.scene==='book')leaveBook();
 }
});
let dblSceneAtStart=null;
document.addEventListener('dblclick',e=>{dblSceneAtStart=game?game.scene:null},true);
document.addEventListener('dblclick',e=>{
 // Solo vuelve al mesón si el doble clic empezó YA en la pantalla de verificación
 // (si no, el mismo doble clic que abre la verificación la cerraría de inmediato).
 if(!game||game.scene!=='inspect'||dblSceneAtStart!=='inspect'||ui.modal)return;
 const t=e.target;
 if(!t.isConnected||!t.closest||t.closest('button,input,select,textarea,a'))return;
 if(t.closest('.inspect-doc,.chile-id-card,.idtpl')){e.preventDefault();goScene('counter')}
});
function bindDrag(){for(const el of app.querySelectorAll('.draggable')){
 let start=null,position={x:0,y:0},didDrag=false;
 el.addEventListener('pointerdown',e=>{if(e.button!==0||e.pointerType==='touch')return;if(e.target.closest&&e.target.closest('button,a,input,select,textarea'))return;start={x:e.clientX,y:e.clientY,x0:position.x,y0:position.y};didDrag=false;el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!start)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)+Math.abs(dy)>7)didDrag=true;if(didDrag){position.x=Math.min(180,Math.max(-180,start.x0+dx));position.y=Math.min(100,Math.max(-100,start.y0+dy));el.style.transform=`translate(${position.x}px,${position.y}px)`;el.style.zIndex='5'}});
 el.addEventListener('pointerup',()=>{start=null});
 el.addEventListener('pointercancel',()=>{start=null});
 el.addEventListener('dblclick',e=>{if(game.scene==='counter'&&!didDrag){e.preventDefault();ui.inspectZoom=100;goScene('inspect')}});
 }
}
// Bootstrap. The saved state stays local to this browser/device.
if(TACA_PREVIEW){game=newState();openTacaPreview(2);}
else if(load()){game=load();ui.modal=game.pendingGift?'gift-reveal':null;render()}else menuHtml();

if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopMusic()} else if(ui.musicEnabled){playMusic()}
});

// ===== Iconos en pixel art en lugar de emojis (1.9.222) =====
// Los textos del juego conservan su símbolo (para tests y accesibilidad); se dibuja el sprite encima.
const ICON_MAP={'⚠':'alerta','☎':'telefono','⚖':'balanza','☂':'paraguas','📦':'caja','🔧':'llave','❄':'nieve','🛒':'carrito','⛔':'prohibido','✔':'check','✓':'check','♥':'corazon','▶':'play','💧':'gota','💼':'maletin','🔒':'candado','💵':'efectivo','🌅':'amanecer','🔎':'lupa','⌕':'lupa','🌇':'atardecer','🌙':'luna','🪙':'moneda','⚕':'cruz','✈':'avion','⌛':'reloj','🍞':'pan','☠':'calavera','🏆':'trofeo',
 '✎':'lapiz','✚':'botiquin','★':'estrella','≫':'flechas_rapidas','⇉':'doble_flecha','☼':'sol','☼☼':'tres_soles','▤':'libro','◉':'ojo','⚑':'bandera','♢':'regalo','◍':'mundo','▩':'album','▦':'calendario','✦':'estampa_dorada','❖':'carta','✧':'cartas','♪':'nota','♫':'nota','♬':'nota','✪':'medalla',
 '▧':'huella','▣':'caja_fuerte','↶':'devolver','ⓘ':'info','⌂':'casa','☰':'menu','☷':'menu','✕':'cerrar','✗':'cerrar','←':'volver'};
const ICON_KEYS=Object.keys(ICON_MAP).sort((a,b)=>b.length-a.length);
const ICON_RE=new RegExp('(?:'+ICON_KEYS.join('|')+')\\uFE0F?','gu');
const ICON_TEST=new RegExp('['+ICON_KEYS.join('')+']','u');
// Un mismo símbolo puede significar cosas distintas según el texto que lo sigue o el contenedor.
function iconFor(g,after,el){
 if(g==='▣'&&/^\s*REGISTRO SIS/.test(after))return 'lupa';
 if(g==='▦'&&/^\s*ÁLBUM/.test(after))return 'album';
 if(g==='▦'&&el&&el.closest&&el.closest('.ach-icon'))return 'estampa';
 return ICON_MAP[g];
}
const ACH_TEXT_ICONS={'7':'num7','14':'num14','30':'num30','$':'dolar','$$':'dolar2','?':'interrogacion','○':'candado'};
function iconizeAchievements(base){
 const list=[...(base.matches&&base.matches('.ach-icon')?[base]:[]),...(base.querySelectorAll?base.querySelectorAll('.ach-icon'):[])];
 for(const el of list){
  if(el.querySelector('.ico'))continue;const t=el.textContent.trim(),name=ACH_TEXT_ICONS[t];if(!name)continue;
  const sp=document.createElement('span');sp.className='ico';sp.setAttribute('aria-hidden','true');sp.style.backgroundImage=`url(assets/ui/${name}.png)`;sp.textContent=t;el.textContent='';el.appendChild(sp);
 }
}
function iconizeNode(root){
 if(!root||typeof document==='undefined')return;
 const base=root.nodeType===3?root.parentNode:root;if(!base||!base.closest)return;
 iconizeAchievements(base);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
  if(!n.nodeValue||!ICON_TEST.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
  const el=n.parentNode;if(!el||el.closest('.ico,script,style,textarea,option,title'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const n of nodes){
  const text=n.nodeValue,frag=document.createDocumentFragment();let last=0,m;ICON_RE.lastIndex=0;
  while((m=ICON_RE.exec(text))){
   const g=m[0].replace(/️/g,''),name=iconFor(g,text.slice(m.index+m[0].length),n.parentNode);if(!name)continue;
   if(m.index>last)frag.appendChild(document.createTextNode(text.slice(last,m.index)));
   const sp=document.createElement('span');sp.className='ico';sp.setAttribute('aria-hidden','true');sp.style.backgroundImage=`url(assets/ui/${name}.png)`;sp.textContent=m[0];frag.appendChild(sp);last=m.index+m[0].length;
  }
  if(last===0)continue;if(last<text.length)frag.appendChild(document.createTextNode(text.slice(last)));
  n.parentNode.replaceChild(frag,n);
 }
}
if(typeof document!=='undefined'&&typeof MutationObserver!=='undefined'){
 let pending=false;const queue=new Set();
 const obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')queue.add(m.target);else for(const a of m.addedNodes)queue.add(a)}
  if(pending)return;pending=true;Promise.resolve().then(()=>{pending=false;const items=[...queue];queue.clear();for(const n of items)if(n.isConnected)iconizeNode(n);obs.takeRecords()})});
 obs.observe(document.body,{childList:true,subtree:true,characterData:true});
 iconizeNode(document.body);
}
