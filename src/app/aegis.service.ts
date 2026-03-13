import { Injectable, signal } from '@angular/core';

export interface AuditResult {
  metrics: {
    score: number;
    critical: number;
    high: number;
    soc2_status: string;
    hipaa_status: string;
    mttd?: string;
    mttr?: string;
    mitre_coverage?: string;
  };
  compliance: Array<{ framework: string; desc: string; pass: boolean }>;
  attack_graph: string;
  findings: Array<{
    severity: string;
    title: string;
    location: string;
    cve: string;
    mitre_attack?: string;
    mitre_d3fend?: string;
    explanation: string;
    code_old: string;
    code_new: string;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class AegisService {
  sastFiles = signal<{path: string, content: string}[]>([]);
  dastData = signal<{name: string, content: string} | null>(null);
  plugins = signal<any[]>([]);
  frameworks = signal({ msf: false, nuclei: false, sqlmap: false });
  lastAuditResult = signal<AuditResult | null>(null);
  isAuthenticated = signal(true);
  
  aiEngine = signal('google');
  aiToken = signal('');
  
  c2Uri = signal('');
  c2Token = signal('');
  c2Directives = signal('');
  
  isSastEnabled = signal(false);
  isDastEnabled = signal(false);
  isC2Enabled = signal(false);
  
  isMsfEnabled = signal(false);
  isNucleiEnabled = signal(false);
  isSqlmapEnabled = signal(false);

  async mountDirectory() {
    try {
      if (!(window as any).showDirectoryPicker) {
        throw new Error("File System Access API not supported in this browser.");
      }
      const dirHandle = await (window as any).showDirectoryPicker();
      const files: {path: string, content: string}[] = [];
      
      const processDirectory = async (handle: any, path: string) => {
        for await (const entry of handle.values()) {
          if (entry.name === 'node_modules' || entry.name === '.git') continue;
          
          if (entry.kind === 'directory') {
            await processDirectory(entry, path + entry.name + '/');
          } else if (entry.kind === 'file') {
            if (entry.name.endsWith('.js') || entry.name.endsWith('.py') || entry.name.endsWith('.java') || entry.name.endsWith('.ts')) {
              const file = await entry.getFile();
              const content = await file.text();
              files.push({ path: path + entry.name, content: content });
            }
          }
        }
      };
      
      await processDirectory(dirHandle, '/');
      this.sastFiles.set(files);
      this.isSastEnabled.set(true);
      return files.length;
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error("SAST Mount Failed:", err);
        throw err;
      }
      return 0;
    }
  }

  handleDastUpload(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.dastData.set({ name: file.name, content: e.target?.result as string });
      this.isDastEnabled.set(true);
    };
    reader.readAsText(file);
  }

  installFramework(id: 'msf' | 'nuclei' | 'sqlmap') {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        this.frameworks.update(f => ({ ...f, [id]: true }));
        if (id === 'msf') this.isMsfEnabled.set(true);
        if (id === 'nuclei') this.isNucleiEnabled.set(true);
        if (id === 'sqlmap') this.isSqlmapEnabled.set(true);
        resolve();
      }, 2000);
    });
  }

  buildSystemPrompt() {
    return `You are AEGIS V10, an elite Autonomous Cyber Triad Orchestrator (Red, Blue, Purple Team AI). Analyze the provided context and return ONLY a raw JSON object matching this exact schema, no markdown blocks, no backticks:
{
  "metrics": { "score": (0-100), "critical": (int), "high": (int), "soc2_status": "PASS|FAIL", "hipaa_status": "PASS|FAIL", "mttd": "string (e.g., '120ms')", "mttr": "string (e.g., '450ms')", "mitre_coverage": "string (e.g., '85%')" },
  "compliance": [ { "framework": "string", "desc": "string", "pass": boolean } ],
  "attack_graph": "Mermaid JS graph TD syntax string representing the attack path and defensive response",
  "findings": [
    {
      "severity": "CRITICAL|HIGH|MEDIUM|LOW",
      "title": "string",
      "location": "string",
      "cve": "string",
      "mitre_attack": "string (e.g., 'T1059.001 - Command and Scripting Interpreter: PowerShell')",
      "mitre_d3fend": "string (e.g., 'D3-IT - Isolate: Network Security Group Alteration')",
      "explanation": "string",
      "code_old": "string (Offensive Payload / Vulnerable Code)",
      "code_new": "string (Defensive Remediation / IaC Patch)"
    }
  ]
}`;
  }

  buildContextPayload() {
    let context = "=== AUDIT CONTEXT ===\n";
    
    if (this.isSastEnabled() && this.sastFiles().length > 0) {
        context += "\n[SAST DATA]\n";
        this.sastFiles().slice(0, 5).forEach(f => {
            context += `File: ${f.path}\nContent:\n${f.content.substring(0, 1000)}\n---\n`;
        });
    }

    if (this.isDastEnabled() && this.dastData()) {
        context += `\n[DAST DATA]\nFile: ${this.dastData()!.name}\nContent:\n${this.dastData()!.content.substring(0, 2000)}\n`;
    }

    if (this.isC2Enabled()) {
        context += `\n[C2 AGENT CONFIG]\nURI: ${this.c2Uri()}\nDirectives: ${this.c2Directives()}\n`;
    }

    context += `\n[OFFENSIVE FRAMEWORKS]\n`;
    if (this.frameworks().msf && this.isMsfEnabled()) context += `Metasploit: ARMED\n`;
    if (this.frameworks().nuclei && this.isNucleiEnabled()) context += `Nuclei: ARMED\n`;
    if (this.frameworks().sqlmap && this.isSqlmapEnabled()) context += `SQLMap: ARMED\n`;

    if (context === "=== AUDIT CONTEXT ===\n") {
        context += "No modules armed. Perform baseline generic security audit, simulating a Red Team attack and Blue Team response.";
    }

    return context;
  }

  async commenceNeuralAudit() {
    const token = this.aiToken() || (window as any).GEMINI_API_KEY;
    if (!token) {
      throw new Error("Authorization Protocol Failure: Bearer token is required.");
    }

    const systemPrompt = this.buildSystemPrompt();
    const userContext = this.buildContextPayload();

    try {
      let jsonResponseStr = "";
      if (this.aiEngine() === 'google') {
        jsonResponseStr = await (window as any).callGeminiAPI(systemPrompt, userContext, token);
      } else {
        // OpenAI mock or implementation
        throw new Error("OpenAI not implemented in this demo.");
      }

      jsonResponseStr = jsonResponseStr.replace(/^```json/i, '').replace(/^```/, '').replace(/```$/, '').trim();
      const parsedData = JSON.parse(jsonResponseStr);
      this.lastAuditResult.set(parsedData);
      return parsedData;
    } catch (err) {
      console.error("Neural Audit Failed:", err);
      throw err;
    }
  }
}
