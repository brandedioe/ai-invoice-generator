export function loadConfig(env=process.env){
  const port=Number(env.PORT||4000);
  if(!Number.isInteger(port)||port<1||port>65535) throw new Error('PORT must be a valid port');
  return {port,corsOrigins:(env.CORS_ORIGINS||'http://localhost:4000').split(',').map(s=>s.trim()).filter(Boolean),
  geminiApiKey:env.GEMINI_API_KEY||'',dataFile:env.DATA_FILE||'./data/invoices.json'};
}
