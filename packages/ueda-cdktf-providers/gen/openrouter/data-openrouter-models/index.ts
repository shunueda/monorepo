// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface DataOpenrouterModelsConfig extends cdktf.TerraformMetaArguments {
  /**
  * Filter models by architecture/model family (e.g. GPT, Claude, Gemini, Llama).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#arch DataOpenrouterModels#arch}
  */
  readonly arch?: string;
  /**
  * Filter models by use case category. must be one of ["programming", "roleplay", "marketing", "marketing/seo", "technology", "science", "translation", "legal", "finance", "health", "trivia", "academia"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#category DataOpenrouterModels#category}
  */
  readonly category?: string;
  /**
  * Minimum context length (tokens). Models with smaller context are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#context DataOpenrouterModels#context}
  */
  readonly context?: number;
  /**
  * Filter by distillation capability. "true" returns only distillable models, "false" excludes them. must be one of ["true", "false"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#distillable DataOpenrouterModels#distillable}
  */
  readonly distillable?: string;
  /**
  * Filter models by the request API paths they serve, as listed in each model's `endpoints` field. Comma-separated; a model must serve every listed path. Valid values: /api/v1/chat/completions, /api/v1/completions, /api/v1/messages, /api/v1/responses, /api/v1/embeddings, /api/v1/rerank, /api/v1/decisions, /api/alpha/extractions, /api/v1/videos, /api/v1/audio/speech, /api/v1/audio/transcriptions, /api/v1/images, /api/v1/batches. Alias paths (/api/alpha/decisions, /api/v1/images/generations) are also accepted and match their documented path. When set without `output_modalities`, models of every output modality are considered (the companion `/api/alpha/extractions` route is served by text and decisions models alike).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#endpoints DataOpenrouterModels#endpoints}
  */
  readonly endpoints?: string;
  /**
  * Filter models by input modality. Comma-separated list of: text, image, audio, file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#input_modalities DataOpenrouterModels#input_modalities}
  */
  readonly inputModalities?: string;
  /**
  * Maximum model age in days since its creation date.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_age_days DataOpenrouterModels#max_age_days}
  */
  readonly maxAgeDays?: number;
  /**
  * Deprecated: Artificial Analysis has retired its Agentic Index; no model has a score, so this matches no model.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_agentic_index DataOpenrouterModels#max_agentic_index}
  */
  readonly maxAgenticIndex?: number;
  /**
  * Maximum Artificial Analysis Coding Agent Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_coding_agent_index DataOpenrouterModels#max_coding_agent_index}
  */
  readonly maxCodingAgentIndex?: number;
  /**
  * Deprecated: Artificial Analysis has retired its Coding Index; no model has a score, so this matches no model.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_coding_index DataOpenrouterModels#max_coding_index}
  */
  readonly maxCodingIndex?: number;
  /**
  * Maximum Artificial Analysis Cyber Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_cyber_index DataOpenrouterModels#max_cyber_index}
  */
  readonly maxCyberIndex?: number;
  /**
  * Maximum Artificial Analysis Decision Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_decision_index DataOpenrouterModels#max_decision_index}
  */
  readonly maxDecisionIndex?: number;
  /**
  * Maximum Artificial Analysis Economics Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_economics_index DataOpenrouterModels#max_economics_index}
  */
  readonly maxEconomicsIndex?: number;
  /**
  * Maximum Artificial Analysis Engineering Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_engineering_index DataOpenrouterModels#max_engineering_index}
  */
  readonly maxEngineeringIndex?: number;
  /**
  * Maximum Artificial Analysis Finance & Accounting Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_finance_and_accounting_index DataOpenrouterModels#max_finance_and_accounting_index}
  */
  readonly maxFinanceAndAccountingIndex?: number;
  /**
  * Maximum Artificial Analysis Healthcare & Medical Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_healthcare_and_medical_index DataOpenrouterModels#max_healthcare_and_medical_index}
  */
  readonly maxHealthcareAndMedicalIndex?: number;
  /**
  * Maximum Artificial Analysis Intelligence Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_intelligence_index DataOpenrouterModels#max_intelligence_index}
  */
  readonly maxIntelligenceIndex?: number;
  /**
  * Maximum Artificial Analysis Legal Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_legal_index DataOpenrouterModels#max_legal_index}
  */
  readonly maxLegalIndex?: number;
  /**
  * Maximum Artificial Analysis Multilingual Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_multilingual_index DataOpenrouterModels#max_multilingual_index}
  */
  readonly maxMultilingualIndex?: number;
  /**
  * Maximum Artificial Analysis Openness Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_openness_index DataOpenrouterModels#max_openness_index}
  */
  readonly maxOpennessIndex?: number;
  /**
  * Maximum completion (output) price in $/M tokens.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_output_price DataOpenrouterModels#max_output_price}
  */
  readonly maxOutputPrice?: number;
  /**
  * Maximum prompt price in $/M tokens.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_price DataOpenrouterModels#max_price}
  */
  readonly maxPrice?: number;
  /**
  * Maximum Artificial Analysis Strategy & Ops Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_strategy_and_ops_index DataOpenrouterModels#max_strategy_and_ops_index}
  */
  readonly maxStrategyAndOpsIndex?: number;
  /**
  * Maximum tool-calling success rate, as a fraction in [0, 1].
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#max_tool_success_rate DataOpenrouterModels#max_tool_success_rate}
  */
  readonly maxToolSuccessRate?: number;
  /**
  * Minimum model age in days since its creation date.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_age_days DataOpenrouterModels#min_age_days}
  */
  readonly minAgeDays?: number;
  /**
  * Deprecated: Artificial Analysis has retired its Agentic Index; no model has a score, so this matches no model.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_agentic_index DataOpenrouterModels#min_agentic_index}
  */
  readonly minAgenticIndex?: number;
  /**
  * Minimum Artificial Analysis Coding Agent Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_coding_agent_index DataOpenrouterModels#min_coding_agent_index}
  */
  readonly minCodingAgentIndex?: number;
  /**
  * Deprecated: Artificial Analysis has retired its Coding Index; no model has a score, so this matches no model.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_coding_index DataOpenrouterModels#min_coding_index}
  */
  readonly minCodingIndex?: number;
  /**
  * Minimum Artificial Analysis Cyber Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_cyber_index DataOpenrouterModels#min_cyber_index}
  */
  readonly minCyberIndex?: number;
  /**
  * Minimum Artificial Analysis Decision Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_decision_index DataOpenrouterModels#min_decision_index}
  */
  readonly minDecisionIndex?: number;
  /**
  * Minimum Artificial Analysis Economics Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_economics_index DataOpenrouterModels#min_economics_index}
  */
  readonly minEconomicsIndex?: number;
  /**
  * Minimum Artificial Analysis Engineering Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_engineering_index DataOpenrouterModels#min_engineering_index}
  */
  readonly minEngineeringIndex?: number;
  /**
  * Minimum Artificial Analysis Finance & Accounting Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_finance_and_accounting_index DataOpenrouterModels#min_finance_and_accounting_index}
  */
  readonly minFinanceAndAccountingIndex?: number;
  /**
  * Minimum Artificial Analysis Healthcare & Medical Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_healthcare_and_medical_index DataOpenrouterModels#min_healthcare_and_medical_index}
  */
  readonly minHealthcareAndMedicalIndex?: number;
  /**
  * Minimum Artificial Analysis Intelligence Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_intelligence_index DataOpenrouterModels#min_intelligence_index}
  */
  readonly minIntelligenceIndex?: number;
  /**
  * Minimum Artificial Analysis Legal Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_legal_index DataOpenrouterModels#min_legal_index}
  */
  readonly minLegalIndex?: number;
  /**
  * Minimum Artificial Analysis Multilingual Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_multilingual_index DataOpenrouterModels#min_multilingual_index}
  */
  readonly minMultilingualIndex?: number;
  /**
  * Minimum Artificial Analysis Openness Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_openness_index DataOpenrouterModels#min_openness_index}
  */
  readonly minOpennessIndex?: number;
  /**
  * Minimum completion (output) price in $/M tokens.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_output_price DataOpenrouterModels#min_output_price}
  */
  readonly minOutputPrice?: number;
  /**
  * Minimum prompt price in $/M tokens.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_price DataOpenrouterModels#min_price}
  */
  readonly minPrice?: number;
  /**
  * Minimum Artificial Analysis Strategy & Ops Index score (0-100); unscored models are excluded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_strategy_and_ops_index DataOpenrouterModels#min_strategy_and_ops_index}
  */
  readonly minStrategyAndOpsIndex?: number;
  /**
  * Minimum tool-calling success rate, as a fraction in [0, 1] (e.g. 0.9 = 90% of requests finishing with a tool_calls finish reason).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#min_tool_success_rate DataOpenrouterModels#min_tool_success_rate}
  */
  readonly minToolSuccessRate?: number;
  /**
  * Filter models by the organization that created the model. Comma-separated list of author slugs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#model_authors DataOpenrouterModels#model_authors}
  */
  readonly modelAuthors?: string;
  /**
  * Filter models by output modality. Accepts a comma-separated list of modalities (text, image, embeddings, audio, video, rerank, decisions, speech, transcription) or "all" to include all models. Defaults to "text".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#output_modalities DataOpenrouterModels#output_modalities}
  */
  readonly outputModalities?: string;
  /**
  * Filter models by hosting provider. Comma-separated list of provider names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#providers DataOpenrouterModels#providers}
  */
  readonly providers?: string;
  /**
  * Free-text search by model name or slug.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#q DataOpenrouterModels#q}
  */
  readonly q?: string;
  /**
  * Filter to models with endpoints in the given data region ("eu" or "us"). must be one of ["eu", "us"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#region DataOpenrouterModels#region}
  */
  readonly region?: string;
  /**
  * Sort the returned models server-side. Prefer this over fetching the full list and sorting client-side. Options: pricing-low-to-high, pricing-high-to-low (average prompt/completion price), context-high-to-low (context length), throughput-high-to-low, latency-low-to-high (recent median performance), most-popular, top-weekly (tokens processed in the last week), newest (creation date), <index>-high-to-low for each Artificial Analysis index (the coding and agentic sorts are deprecated: Artificial Analysis has retired those indexes, so they order by canonical slug and variant alone), design-arena-elo-high-to-low (best Design Arena ELO across arenas). Models without a score for the chosen benchmark are placed last. The decision sort ranks decision models, so pass output_modalities=decisions or all with it. When omitted, the existing default ordering is preserved. must be one of ["most-popular", "newest", "top-weekly", "pricing-low-to-high", "pricing-high-to-low", "context-high-to-low", "throughput-high-to-low", "latency-low-to-high", "intelligence-high-to-low", "coding-high-to-low", "agentic-high-to-low", "finance-and-accounting-high-to-low", "strategy-and-ops-high-to-low", "legal-high-to-low", "healthcare-and-medical-high-to-low", "engineering-high-to-low", "economics-high-to-low", "cyber-high-to-low", "openness-high-to-low", "multilingual-high-to-low", "decision-high-to-low", "coding-agent-high-to-low", "design-arena-elo-high-to-low"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#sort DataOpenrouterModels#sort}
  */
  readonly sort?: string;
  /**
  * Filter models by supported parameter (comma-separated)
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#supported_parameters DataOpenrouterModels#supported_parameters}
  */
  readonly supportedParameters?: string;
  /**
  * Return results as RSS feed
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#use_rss DataOpenrouterModels#use_rss}
  */
  readonly useRss?: string;
  /**
  * Use chat links in RSS feed items
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#use_rss_chat_links DataOpenrouterModels#use_rss_chat_links}
  */
  readonly useRssChatLinks?: string;
  /**
  * Filter to models with zero data retention endpoints. "true" includes Safety Retention endpoints, which may keep safety-flagged prompts for abuse monitoring; "strict" excludes them. Combined with `region`, a single endpoint must be both ZDR and in that region. must be one of ["true", "strict"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#zdr DataOpenrouterModels#zdr}
  */
  readonly zdr?: string;
}
export interface DataOpenrouterModelsDataAliasTarget {
}

export function dataOpenrouterModelsDataAliasTargetToTerraform(struct?: DataOpenrouterModelsDataAliasTarget): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataAliasTargetToHclTerraform(struct?: DataOpenrouterModelsDataAliasTarget): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataAliasTargetOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataAliasTarget | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataAliasTarget | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // slug - computed: true, optional: false, required: false
  public get slug() {
    return this.getStringAttribute('slug');
  }
}
export interface DataOpenrouterModelsDataArchitecture {
}

export function dataOpenrouterModelsDataArchitectureToTerraform(struct?: DataOpenrouterModelsDataArchitecture): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataArchitectureToHclTerraform(struct?: DataOpenrouterModelsDataArchitecture): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataArchitectureOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataArchitecture | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataArchitecture | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // input_modalities - computed: true, optional: false, required: false
  public get inputModalities() {
    return this.getListAttribute('input_modalities');
  }

  // instruct_type - computed: true, optional: false, required: false
  public get instructType() {
    return this.getStringAttribute('instruct_type');
  }

  // modality - computed: true, optional: false, required: false
  public get modality() {
    return this.getStringAttribute('modality');
  }

  // output_modalities - computed: true, optional: false, required: false
  public get outputModalities() {
    return this.getListAttribute('output_modalities');
  }

  // tokenizer - computed: true, optional: false, required: false
  public get tokenizer() {
    return this.getStringAttribute('tokenizer');
  }
}
export interface DataOpenrouterModelsDataBenchmarksArtificialAnalysis {
}

export function dataOpenrouterModelsDataBenchmarksArtificialAnalysisToTerraform(struct?: DataOpenrouterModelsDataBenchmarksArtificialAnalysis): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataBenchmarksArtificialAnalysisToHclTerraform(struct?: DataOpenrouterModelsDataBenchmarksArtificialAnalysis): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataBenchmarksArtificialAnalysisOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataBenchmarksArtificialAnalysis | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataBenchmarksArtificialAnalysis | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // agentic_index - computed: true, optional: false, required: false
  public get agenticIndex() {
    return this.getNumberAttribute('agentic_index');
  }

  // coding_agent_index - computed: true, optional: false, required: false
  public get codingAgentIndex() {
    return this.getNumberAttribute('coding_agent_index');
  }

  // coding_index - computed: true, optional: false, required: false
  public get codingIndex() {
    return this.getNumberAttribute('coding_index');
  }

  // cyber_index - computed: true, optional: false, required: false
  public get cyberIndex() {
    return this.getNumberAttribute('cyber_index');
  }

  // decision_index - computed: true, optional: false, required: false
  public get decisionIndex() {
    return this.getNumberAttribute('decision_index');
  }

  // economics_index - computed: true, optional: false, required: false
  public get economicsIndex() {
    return this.getNumberAttribute('economics_index');
  }

  // engineering_index - computed: true, optional: false, required: false
  public get engineeringIndex() {
    return this.getNumberAttribute('engineering_index');
  }

  // finance_and_accounting_index - computed: true, optional: false, required: false
  public get financeAndAccountingIndex() {
    return this.getNumberAttribute('finance_and_accounting_index');
  }

  // healthcare_and_medical_index - computed: true, optional: false, required: false
  public get healthcareAndMedicalIndex() {
    return this.getNumberAttribute('healthcare_and_medical_index');
  }

  // intelligence_index - computed: true, optional: false, required: false
  public get intelligenceIndex() {
    return this.getNumberAttribute('intelligence_index');
  }

  // legal_index - computed: true, optional: false, required: false
  public get legalIndex() {
    return this.getNumberAttribute('legal_index');
  }

  // multilingual_index - computed: true, optional: false, required: false
  public get multilingualIndex() {
    return this.getNumberAttribute('multilingual_index');
  }

  // openness_index - computed: true, optional: false, required: false
  public get opennessIndex() {
    return this.getNumberAttribute('openness_index');
  }

  // strategy_and_ops_index - computed: true, optional: false, required: false
  public get strategyAndOpsIndex() {
    return this.getNumberAttribute('strategy_and_ops_index');
  }
}
export interface DataOpenrouterModelsDataBenchmarksDesignArena {
}

export function dataOpenrouterModelsDataBenchmarksDesignArenaToTerraform(struct?: DataOpenrouterModelsDataBenchmarksDesignArena): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataBenchmarksDesignArenaToHclTerraform(struct?: DataOpenrouterModelsDataBenchmarksDesignArena): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataBenchmarksDesignArenaOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataOpenrouterModelsDataBenchmarksDesignArena | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataBenchmarksDesignArena | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // arena - computed: true, optional: false, required: false
  public get arena() {
    return this.getStringAttribute('arena');
  }

  // category - computed: true, optional: false, required: false
  public get category() {
    return this.getStringAttribute('category');
  }

  // elo - computed: true, optional: false, required: false
  public get elo() {
    return this.getNumberAttribute('elo');
  }

  // rank - computed: true, optional: false, required: false
  public get rank() {
    return this.getNumberAttribute('rank');
  }

  // win_rate - computed: true, optional: false, required: false
  public get winRate() {
    return this.getNumberAttribute('win_rate');
  }
}

export class DataOpenrouterModelsDataBenchmarksDesignArenaList extends cdktf.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(protected terraformResource: cdktf.IInterpolatingParent, protected terraformAttribute: string, protected wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet)
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataOpenrouterModelsDataBenchmarksDesignArenaOutputReference {
    return new DataOpenrouterModelsDataBenchmarksDesignArenaOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataOpenrouterModelsDataBenchmarks {
}

export function dataOpenrouterModelsDataBenchmarksToTerraform(struct?: DataOpenrouterModelsDataBenchmarks): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataBenchmarksToHclTerraform(struct?: DataOpenrouterModelsDataBenchmarks): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataBenchmarksOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataBenchmarks | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataBenchmarks | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // artificial_analysis - computed: true, optional: false, required: false
  private _artificialAnalysis = new DataOpenrouterModelsDataBenchmarksArtificialAnalysisOutputReference(this, "artificial_analysis");
  public get artificialAnalysis() {
    return this._artificialAnalysis;
  }

  // design_arena - computed: true, optional: false, required: false
  private _designArena = new DataOpenrouterModelsDataBenchmarksDesignArenaList(this, "design_arena", false);
  public get designArena() {
    return this._designArena;
  }
}
export interface DataOpenrouterModelsDataDefaultParameters {
}

export function dataOpenrouterModelsDataDefaultParametersToTerraform(struct?: DataOpenrouterModelsDataDefaultParameters): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataDefaultParametersToHclTerraform(struct?: DataOpenrouterModelsDataDefaultParameters): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataDefaultParametersOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataDefaultParameters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataDefaultParameters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // frequency_penalty - computed: true, optional: false, required: false
  public get frequencyPenalty() {
    return this.getNumberAttribute('frequency_penalty');
  }

  // presence_penalty - computed: true, optional: false, required: false
  public get presencePenalty() {
    return this.getNumberAttribute('presence_penalty');
  }

  // repetition_penalty - computed: true, optional: false, required: false
  public get repetitionPenalty() {
    return this.getNumberAttribute('repetition_penalty');
  }

  // temperature - computed: true, optional: false, required: false
  public get temperature() {
    return this.getNumberAttribute('temperature');
  }

  // top_k - computed: true, optional: false, required: false
  public get topK() {
    return this.getNumberAttribute('top_k');
  }

  // top_p - computed: true, optional: false, required: false
  public get topP() {
    return this.getNumberAttribute('top_p');
  }
}
export interface DataOpenrouterModelsDataLinks {
}

export function dataOpenrouterModelsDataLinksToTerraform(struct?: DataOpenrouterModelsDataLinks): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataLinksToHclTerraform(struct?: DataOpenrouterModelsDataLinks): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataLinksOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataLinks | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataLinks | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // details - computed: true, optional: false, required: false
  public get details() {
    return this.getStringAttribute('details');
  }
}
export interface DataOpenrouterModelsDataPerRequestLimits {
}

export function dataOpenrouterModelsDataPerRequestLimitsToTerraform(struct?: DataOpenrouterModelsDataPerRequestLimits): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataPerRequestLimitsToHclTerraform(struct?: DataOpenrouterModelsDataPerRequestLimits): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataPerRequestLimitsOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataPerRequestLimits | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataPerRequestLimits | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // completion_tokens - computed: true, optional: false, required: false
  public get completionTokens() {
    return this.getNumberAttribute('completion_tokens');
  }

  // prompt_tokens - computed: true, optional: false, required: false
  public get promptTokens() {
    return this.getNumberAttribute('prompt_tokens');
  }
}
export interface DataOpenrouterModelsDataPricingOverrides {
}

export function dataOpenrouterModelsDataPricingOverridesToTerraform(struct?: DataOpenrouterModelsDataPricingOverrides): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataPricingOverridesToHclTerraform(struct?: DataOpenrouterModelsDataPricingOverrides): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataPricingOverridesOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataOpenrouterModelsDataPricingOverrides | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataPricingOverrides | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // audio - computed: true, optional: false, required: false
  public get audio() {
    return this.getStringAttribute('audio');
  }

  // completion - computed: true, optional: false, required: false
  public get completion() {
    return this.getStringAttribute('completion');
  }

  // input_audio_cache - computed: true, optional: false, required: false
  public get inputAudioCache() {
    return this.getStringAttribute('input_audio_cache');
  }

  // input_cache_read - computed: true, optional: false, required: false
  public get inputCacheRead() {
    return this.getStringAttribute('input_cache_read');
  }

  // input_cache_write - computed: true, optional: false, required: false
  public get inputCacheWrite() {
    return this.getStringAttribute('input_cache_write');
  }

  // input_cache_write_1h - computed: true, optional: false, required: false
  public get inputCacheWrite1H() {
    return this.getStringAttribute('input_cache_write_1h');
  }

  // min_prompt_tokens - computed: true, optional: false, required: false
  public get minPromptTokens() {
    return this.getNumberAttribute('min_prompt_tokens');
  }

  // min_unit_index - computed: true, optional: false, required: false
  public get minUnitIndex() {
    return this.getNumberAttribute('min_unit_index');
  }

  // prompt - computed: true, optional: false, required: false
  public get prompt() {
    return this.getStringAttribute('prompt');
  }

  // utc_days - computed: true, optional: false, required: false
  public get utcDays() {
    return this.getListAttribute('utc_days');
  }

  // utc_end - computed: true, optional: false, required: false
  public get utcEnd() {
    return this.getNumberAttribute('utc_end');
  }

  // utc_start - computed: true, optional: false, required: false
  public get utcStart() {
    return this.getNumberAttribute('utc_start');
  }
}

export class DataOpenrouterModelsDataPricingOverridesList extends cdktf.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(protected terraformResource: cdktf.IInterpolatingParent, protected terraformAttribute: string, protected wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet)
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataOpenrouterModelsDataPricingOverridesOutputReference {
    return new DataOpenrouterModelsDataPricingOverridesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataOpenrouterModelsDataPricing {
}

export function dataOpenrouterModelsDataPricingToTerraform(struct?: DataOpenrouterModelsDataPricing): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataPricingToHclTerraform(struct?: DataOpenrouterModelsDataPricing): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataPricingOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataPricing | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataPricing | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // audio - computed: true, optional: false, required: false
  public get audio() {
    return this.getStringAttribute('audio');
  }

  // audio_output - computed: true, optional: false, required: false
  public get audioOutput() {
    return this.getStringAttribute('audio_output');
  }

  // completion - computed: true, optional: false, required: false
  public get completion() {
    return this.getStringAttribute('completion');
  }

  // discount - computed: true, optional: false, required: false
  public get discount() {
    return this.getNumberAttribute('discount');
  }

  // image - computed: true, optional: false, required: false
  public get image() {
    return this.getStringAttribute('image');
  }

  // image_output - computed: true, optional: false, required: false
  public get imageOutput() {
    return this.getStringAttribute('image_output');
  }

  // image_token - computed: true, optional: false, required: false
  public get imageToken() {
    return this.getStringAttribute('image_token');
  }

  // input_audio_cache - computed: true, optional: false, required: false
  public get inputAudioCache() {
    return this.getStringAttribute('input_audio_cache');
  }

  // input_cache_read - computed: true, optional: false, required: false
  public get inputCacheRead() {
    return this.getStringAttribute('input_cache_read');
  }

  // input_cache_write - computed: true, optional: false, required: false
  public get inputCacheWrite() {
    return this.getStringAttribute('input_cache_write');
  }

  // input_cache_write_1h - computed: true, optional: false, required: false
  public get inputCacheWrite1H() {
    return this.getStringAttribute('input_cache_write_1h');
  }

  // internal_reasoning - computed: true, optional: false, required: false
  public get internalReasoning() {
    return this.getStringAttribute('internal_reasoning');
  }

  // overrides - computed: true, optional: false, required: false
  private _overrides = new DataOpenrouterModelsDataPricingOverridesList(this, "overrides", false);
  public get overrides() {
    return this._overrides;
  }

  // prompt - computed: true, optional: false, required: false
  public get prompt() {
    return this.getStringAttribute('prompt');
  }

  // request - computed: true, optional: false, required: false
  public get request() {
    return this.getStringAttribute('request');
  }

  // web_search - computed: true, optional: false, required: false
  public get webSearch() {
    return this.getStringAttribute('web_search');
  }
}
export interface DataOpenrouterModelsDataReasoning {
}

export function dataOpenrouterModelsDataReasoningToTerraform(struct?: DataOpenrouterModelsDataReasoning): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataReasoningToHclTerraform(struct?: DataOpenrouterModelsDataReasoning): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataReasoningOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataReasoning | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataReasoning | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // default_effort - computed: true, optional: false, required: false
  public get defaultEffort() {
    return this.getStringAttribute('default_effort');
  }

  // default_enabled - computed: true, optional: false, required: false
  public get defaultEnabled() {
    return this.getBooleanAttribute('default_enabled');
  }

  // mandatory - computed: true, optional: false, required: false
  public get mandatory() {
    return this.getBooleanAttribute('mandatory');
  }

  // persistent - computed: true, optional: false, required: false
  public get persistent() {
    return this.getBooleanAttribute('persistent');
  }

  // supported_efforts - computed: true, optional: false, required: false
  public get supportedEfforts() {
    return this.getListAttribute('supported_efforts');
  }

  // supports_max_tokens - computed: true, optional: false, required: false
  public get supportsMaxTokens() {
    return this.getBooleanAttribute('supports_max_tokens');
  }
}
export interface DataOpenrouterModelsDataTopProvider {
}

export function dataOpenrouterModelsDataTopProviderToTerraform(struct?: DataOpenrouterModelsDataTopProvider): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataTopProviderToHclTerraform(struct?: DataOpenrouterModelsDataTopProvider): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataTopProviderOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsDataTopProvider | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsDataTopProvider | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // context_length - computed: true, optional: false, required: false
  public get contextLength() {
    return this.getNumberAttribute('context_length');
  }

  // is_moderated - computed: true, optional: false, required: false
  public get isModerated() {
    return this.getBooleanAttribute('is_moderated');
  }

  // max_completion_tokens - computed: true, optional: false, required: false
  public get maxCompletionTokens() {
    return this.getNumberAttribute('max_completion_tokens');
  }
}
export interface DataOpenrouterModelsData {
}

export function dataOpenrouterModelsDataToTerraform(struct?: DataOpenrouterModelsData): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsDataToHclTerraform(struct?: DataOpenrouterModelsData): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsDataOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataOpenrouterModelsData | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsData | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // alias_target - computed: true, optional: false, required: false
  private _aliasTarget = new DataOpenrouterModelsDataAliasTargetOutputReference(this, "alias_target");
  public get aliasTarget() {
    return this._aliasTarget;
  }

  // architecture - computed: true, optional: false, required: false
  private _architecture = new DataOpenrouterModelsDataArchitectureOutputReference(this, "architecture");
  public get architecture() {
    return this._architecture;
  }

  // benchmarks - computed: true, optional: false, required: false
  private _benchmarks = new DataOpenrouterModelsDataBenchmarksOutputReference(this, "benchmarks");
  public get benchmarks() {
    return this._benchmarks;
  }

  // canonical_slug - computed: true, optional: false, required: false
  public get canonicalSlug() {
    return this.getStringAttribute('canonical_slug');
  }

  // context_length - computed: true, optional: false, required: false
  public get contextLength() {
    return this.getNumberAttribute('context_length');
  }

  // created - computed: true, optional: false, required: false
  public get created() {
    return this.getNumberAttribute('created');
  }

  // default_parameters - computed: true, optional: false, required: false
  private _defaultParameters = new DataOpenrouterModelsDataDefaultParametersOutputReference(this, "default_parameters");
  public get defaultParameters() {
    return this._defaultParameters;
  }

  // description - computed: true, optional: false, required: false
  public get description() {
    return this.getStringAttribute('description');
  }

  // endpoints - computed: true, optional: false, required: false
  public get endpoints() {
    return this.getListAttribute('endpoints');
  }

  // expiration_date - computed: true, optional: false, required: false
  public get expirationDate() {
    return this.getStringAttribute('expiration_date');
  }

  // hugging_face_id - computed: true, optional: false, required: false
  public get huggingFaceId() {
    return this.getStringAttribute('hugging_face_id');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // is_open_weight - computed: true, optional: false, required: false
  public get isOpenWeight() {
    return this.getBooleanAttribute('is_open_weight');
  }

  // knowledge_cutoff - computed: true, optional: false, required: false
  public get knowledgeCutoff() {
    return this.getStringAttribute('knowledge_cutoff');
  }

  // links - computed: true, optional: false, required: false
  private _links = new DataOpenrouterModelsDataLinksOutputReference(this, "links");
  public get links() {
    return this._links;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // per_request_limits - computed: true, optional: false, required: false
  private _perRequestLimits = new DataOpenrouterModelsDataPerRequestLimitsOutputReference(this, "per_request_limits");
  public get perRequestLimits() {
    return this._perRequestLimits;
  }

  // pricing - computed: true, optional: false, required: false
  private _pricing = new DataOpenrouterModelsDataPricingOutputReference(this, "pricing");
  public get pricing() {
    return this._pricing;
  }

  // reasoning - computed: true, optional: false, required: false
  private _reasoning = new DataOpenrouterModelsDataReasoningOutputReference(this, "reasoning");
  public get reasoning() {
    return this._reasoning;
  }

  // supported_parameters - computed: true, optional: false, required: false
  public get supportedParameters() {
    return this.getListAttribute('supported_parameters');
  }

  // supported_voices - computed: true, optional: false, required: false
  public get supportedVoices() {
    return this.getListAttribute('supported_voices');
  }

  // top_provider - computed: true, optional: false, required: false
  private _topProvider = new DataOpenrouterModelsDataTopProviderOutputReference(this, "top_provider");
  public get topProvider() {
    return this._topProvider;
  }
}

export class DataOpenrouterModelsDataList extends cdktf.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(protected terraformResource: cdktf.IInterpolatingParent, protected terraformAttribute: string, protected wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet)
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataOpenrouterModelsDataOutputReference {
    return new DataOpenrouterModelsDataOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataOpenrouterModelsLinks {
}

export function dataOpenrouterModelsLinksToTerraform(struct?: DataOpenrouterModelsLinks): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function dataOpenrouterModelsLinksToHclTerraform(struct?: DataOpenrouterModelsLinks): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class DataOpenrouterModelsLinksOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataOpenrouterModelsLinks | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataOpenrouterModelsLinks | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // next - computed: true, optional: false, required: false
  public get next() {
    return this.getStringAttribute('next');
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models openrouter_models}
*/
export class DataOpenrouterModels extends cdktf.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_models";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a DataOpenrouterModels resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataOpenrouterModels to import
  * @param importFromId The id of the existing DataOpenrouterModels that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataOpenrouterModels to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_models", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.519/docs/data-sources/models openrouter_models} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataOpenrouterModelsConfig = {}
  */
  public constructor(scope: Construct, id: string, config: DataOpenrouterModelsConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'openrouter_models',
      terraformGeneratorMetadata: {
        providerName: 'openrouter',
        providerVersion: '0.3.519'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._arch = config.arch;
    this._category = config.category;
    this._context = config.context;
    this._distillable = config.distillable;
    this._endpoints = config.endpoints;
    this._inputModalities = config.inputModalities;
    this._maxAgeDays = config.maxAgeDays;
    this._maxAgenticIndex = config.maxAgenticIndex;
    this._maxCodingAgentIndex = config.maxCodingAgentIndex;
    this._maxCodingIndex = config.maxCodingIndex;
    this._maxCyberIndex = config.maxCyberIndex;
    this._maxDecisionIndex = config.maxDecisionIndex;
    this._maxEconomicsIndex = config.maxEconomicsIndex;
    this._maxEngineeringIndex = config.maxEngineeringIndex;
    this._maxFinanceAndAccountingIndex = config.maxFinanceAndAccountingIndex;
    this._maxHealthcareAndMedicalIndex = config.maxHealthcareAndMedicalIndex;
    this._maxIntelligenceIndex = config.maxIntelligenceIndex;
    this._maxLegalIndex = config.maxLegalIndex;
    this._maxMultilingualIndex = config.maxMultilingualIndex;
    this._maxOpennessIndex = config.maxOpennessIndex;
    this._maxOutputPrice = config.maxOutputPrice;
    this._maxPrice = config.maxPrice;
    this._maxStrategyAndOpsIndex = config.maxStrategyAndOpsIndex;
    this._maxToolSuccessRate = config.maxToolSuccessRate;
    this._minAgeDays = config.minAgeDays;
    this._minAgenticIndex = config.minAgenticIndex;
    this._minCodingAgentIndex = config.minCodingAgentIndex;
    this._minCodingIndex = config.minCodingIndex;
    this._minCyberIndex = config.minCyberIndex;
    this._minDecisionIndex = config.minDecisionIndex;
    this._minEconomicsIndex = config.minEconomicsIndex;
    this._minEngineeringIndex = config.minEngineeringIndex;
    this._minFinanceAndAccountingIndex = config.minFinanceAndAccountingIndex;
    this._minHealthcareAndMedicalIndex = config.minHealthcareAndMedicalIndex;
    this._minIntelligenceIndex = config.minIntelligenceIndex;
    this._minLegalIndex = config.minLegalIndex;
    this._minMultilingualIndex = config.minMultilingualIndex;
    this._minOpennessIndex = config.minOpennessIndex;
    this._minOutputPrice = config.minOutputPrice;
    this._minPrice = config.minPrice;
    this._minStrategyAndOpsIndex = config.minStrategyAndOpsIndex;
    this._minToolSuccessRate = config.minToolSuccessRate;
    this._modelAuthors = config.modelAuthors;
    this._outputModalities = config.outputModalities;
    this._providers = config.providers;
    this._q = config.q;
    this._region = config.region;
    this._sort = config.sort;
    this._supportedParameters = config.supportedParameters;
    this._useRss = config.useRss;
    this._useRssChatLinks = config.useRssChatLinks;
    this._zdr = config.zdr;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // arch - computed: false, optional: true, required: false
  private _arch?: string; 
  public get arch() {
    return this.getStringAttribute('arch');
  }
  public set arch(value: string) {
    this._arch = value;
  }
  public resetArch() {
    this._arch = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get archInput() {
    return this._arch;
  }

  // category - computed: false, optional: true, required: false
  private _category?: string; 
  public get category() {
    return this.getStringAttribute('category');
  }
  public set category(value: string) {
    this._category = value;
  }
  public resetCategory() {
    this._category = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get categoryInput() {
    return this._category;
  }

  // context - computed: false, optional: true, required: false
  private _context?: number; 
  public get context() {
    return this.getNumberAttribute('context');
  }
  public set context(value: number) {
    this._context = value;
  }
  public resetContext() {
    this._context = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contextInput() {
    return this._context;
  }

  // data - computed: true, optional: false, required: false
  private _data = new DataOpenrouterModelsDataList(this, "data", false);
  public get data() {
    return this._data;
  }

  // distillable - computed: false, optional: true, required: false
  private _distillable?: string; 
  public get distillable() {
    return this.getStringAttribute('distillable');
  }
  public set distillable(value: string) {
    this._distillable = value;
  }
  public resetDistillable() {
    this._distillable = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get distillableInput() {
    return this._distillable;
  }

  // endpoints - computed: false, optional: true, required: false
  private _endpoints?: string; 
  public get endpoints() {
    return this.getStringAttribute('endpoints');
  }
  public set endpoints(value: string) {
    this._endpoints = value;
  }
  public resetEndpoints() {
    this._endpoints = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointsInput() {
    return this._endpoints;
  }

  // input_modalities - computed: false, optional: true, required: false
  private _inputModalities?: string; 
  public get inputModalities() {
    return this.getStringAttribute('input_modalities');
  }
  public set inputModalities(value: string) {
    this._inputModalities = value;
  }
  public resetInputModalities() {
    this._inputModalities = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get inputModalitiesInput() {
    return this._inputModalities;
  }

  // links - computed: true, optional: false, required: false
  private _links = new DataOpenrouterModelsLinksOutputReference(this, "links");
  public get links() {
    return this._links;
  }

  // max_age_days - computed: false, optional: true, required: false
  private _maxAgeDays?: number; 
  public get maxAgeDays() {
    return this.getNumberAttribute('max_age_days');
  }
  public set maxAgeDays(value: number) {
    this._maxAgeDays = value;
  }
  public resetMaxAgeDays() {
    this._maxAgeDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxAgeDaysInput() {
    return this._maxAgeDays;
  }

  // max_agentic_index - computed: false, optional: true, required: false
  private _maxAgenticIndex?: number; 
  public get maxAgenticIndex() {
    return this.getNumberAttribute('max_agentic_index');
  }
  public set maxAgenticIndex(value: number) {
    this._maxAgenticIndex = value;
  }
  public resetMaxAgenticIndex() {
    this._maxAgenticIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxAgenticIndexInput() {
    return this._maxAgenticIndex;
  }

  // max_coding_agent_index - computed: false, optional: true, required: false
  private _maxCodingAgentIndex?: number; 
  public get maxCodingAgentIndex() {
    return this.getNumberAttribute('max_coding_agent_index');
  }
  public set maxCodingAgentIndex(value: number) {
    this._maxCodingAgentIndex = value;
  }
  public resetMaxCodingAgentIndex() {
    this._maxCodingAgentIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxCodingAgentIndexInput() {
    return this._maxCodingAgentIndex;
  }

  // max_coding_index - computed: false, optional: true, required: false
  private _maxCodingIndex?: number; 
  public get maxCodingIndex() {
    return this.getNumberAttribute('max_coding_index');
  }
  public set maxCodingIndex(value: number) {
    this._maxCodingIndex = value;
  }
  public resetMaxCodingIndex() {
    this._maxCodingIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxCodingIndexInput() {
    return this._maxCodingIndex;
  }

  // max_cyber_index - computed: false, optional: true, required: false
  private _maxCyberIndex?: number; 
  public get maxCyberIndex() {
    return this.getNumberAttribute('max_cyber_index');
  }
  public set maxCyberIndex(value: number) {
    this._maxCyberIndex = value;
  }
  public resetMaxCyberIndex() {
    this._maxCyberIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxCyberIndexInput() {
    return this._maxCyberIndex;
  }

  // max_decision_index - computed: false, optional: true, required: false
  private _maxDecisionIndex?: number; 
  public get maxDecisionIndex() {
    return this.getNumberAttribute('max_decision_index');
  }
  public set maxDecisionIndex(value: number) {
    this._maxDecisionIndex = value;
  }
  public resetMaxDecisionIndex() {
    this._maxDecisionIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxDecisionIndexInput() {
    return this._maxDecisionIndex;
  }

  // max_economics_index - computed: false, optional: true, required: false
  private _maxEconomicsIndex?: number; 
  public get maxEconomicsIndex() {
    return this.getNumberAttribute('max_economics_index');
  }
  public set maxEconomicsIndex(value: number) {
    this._maxEconomicsIndex = value;
  }
  public resetMaxEconomicsIndex() {
    this._maxEconomicsIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxEconomicsIndexInput() {
    return this._maxEconomicsIndex;
  }

  // max_engineering_index - computed: false, optional: true, required: false
  private _maxEngineeringIndex?: number; 
  public get maxEngineeringIndex() {
    return this.getNumberAttribute('max_engineering_index');
  }
  public set maxEngineeringIndex(value: number) {
    this._maxEngineeringIndex = value;
  }
  public resetMaxEngineeringIndex() {
    this._maxEngineeringIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxEngineeringIndexInput() {
    return this._maxEngineeringIndex;
  }

  // max_finance_and_accounting_index - computed: false, optional: true, required: false
  private _maxFinanceAndAccountingIndex?: number; 
  public get maxFinanceAndAccountingIndex() {
    return this.getNumberAttribute('max_finance_and_accounting_index');
  }
  public set maxFinanceAndAccountingIndex(value: number) {
    this._maxFinanceAndAccountingIndex = value;
  }
  public resetMaxFinanceAndAccountingIndex() {
    this._maxFinanceAndAccountingIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxFinanceAndAccountingIndexInput() {
    return this._maxFinanceAndAccountingIndex;
  }

  // max_healthcare_and_medical_index - computed: false, optional: true, required: false
  private _maxHealthcareAndMedicalIndex?: number; 
  public get maxHealthcareAndMedicalIndex() {
    return this.getNumberAttribute('max_healthcare_and_medical_index');
  }
  public set maxHealthcareAndMedicalIndex(value: number) {
    this._maxHealthcareAndMedicalIndex = value;
  }
  public resetMaxHealthcareAndMedicalIndex() {
    this._maxHealthcareAndMedicalIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxHealthcareAndMedicalIndexInput() {
    return this._maxHealthcareAndMedicalIndex;
  }

  // max_intelligence_index - computed: false, optional: true, required: false
  private _maxIntelligenceIndex?: number; 
  public get maxIntelligenceIndex() {
    return this.getNumberAttribute('max_intelligence_index');
  }
  public set maxIntelligenceIndex(value: number) {
    this._maxIntelligenceIndex = value;
  }
  public resetMaxIntelligenceIndex() {
    this._maxIntelligenceIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxIntelligenceIndexInput() {
    return this._maxIntelligenceIndex;
  }

  // max_legal_index - computed: false, optional: true, required: false
  private _maxLegalIndex?: number; 
  public get maxLegalIndex() {
    return this.getNumberAttribute('max_legal_index');
  }
  public set maxLegalIndex(value: number) {
    this._maxLegalIndex = value;
  }
  public resetMaxLegalIndex() {
    this._maxLegalIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLegalIndexInput() {
    return this._maxLegalIndex;
  }

  // max_multilingual_index - computed: false, optional: true, required: false
  private _maxMultilingualIndex?: number; 
  public get maxMultilingualIndex() {
    return this.getNumberAttribute('max_multilingual_index');
  }
  public set maxMultilingualIndex(value: number) {
    this._maxMultilingualIndex = value;
  }
  public resetMaxMultilingualIndex() {
    this._maxMultilingualIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxMultilingualIndexInput() {
    return this._maxMultilingualIndex;
  }

  // max_openness_index - computed: false, optional: true, required: false
  private _maxOpennessIndex?: number; 
  public get maxOpennessIndex() {
    return this.getNumberAttribute('max_openness_index');
  }
  public set maxOpennessIndex(value: number) {
    this._maxOpennessIndex = value;
  }
  public resetMaxOpennessIndex() {
    this._maxOpennessIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxOpennessIndexInput() {
    return this._maxOpennessIndex;
  }

  // max_output_price - computed: false, optional: true, required: false
  private _maxOutputPrice?: number; 
  public get maxOutputPrice() {
    return this.getNumberAttribute('max_output_price');
  }
  public set maxOutputPrice(value: number) {
    this._maxOutputPrice = value;
  }
  public resetMaxOutputPrice() {
    this._maxOutputPrice = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxOutputPriceInput() {
    return this._maxOutputPrice;
  }

  // max_price - computed: false, optional: true, required: false
  private _maxPrice?: number; 
  public get maxPrice() {
    return this.getNumberAttribute('max_price');
  }
  public set maxPrice(value: number) {
    this._maxPrice = value;
  }
  public resetMaxPrice() {
    this._maxPrice = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxPriceInput() {
    return this._maxPrice;
  }

  // max_strategy_and_ops_index - computed: false, optional: true, required: false
  private _maxStrategyAndOpsIndex?: number; 
  public get maxStrategyAndOpsIndex() {
    return this.getNumberAttribute('max_strategy_and_ops_index');
  }
  public set maxStrategyAndOpsIndex(value: number) {
    this._maxStrategyAndOpsIndex = value;
  }
  public resetMaxStrategyAndOpsIndex() {
    this._maxStrategyAndOpsIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxStrategyAndOpsIndexInput() {
    return this._maxStrategyAndOpsIndex;
  }

  // max_tool_success_rate - computed: false, optional: true, required: false
  private _maxToolSuccessRate?: number; 
  public get maxToolSuccessRate() {
    return this.getNumberAttribute('max_tool_success_rate');
  }
  public set maxToolSuccessRate(value: number) {
    this._maxToolSuccessRate = value;
  }
  public resetMaxToolSuccessRate() {
    this._maxToolSuccessRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxToolSuccessRateInput() {
    return this._maxToolSuccessRate;
  }

  // min_age_days - computed: false, optional: true, required: false
  private _minAgeDays?: number; 
  public get minAgeDays() {
    return this.getNumberAttribute('min_age_days');
  }
  public set minAgeDays(value: number) {
    this._minAgeDays = value;
  }
  public resetMinAgeDays() {
    this._minAgeDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minAgeDaysInput() {
    return this._minAgeDays;
  }

  // min_agentic_index - computed: false, optional: true, required: false
  private _minAgenticIndex?: number; 
  public get minAgenticIndex() {
    return this.getNumberAttribute('min_agentic_index');
  }
  public set minAgenticIndex(value: number) {
    this._minAgenticIndex = value;
  }
  public resetMinAgenticIndex() {
    this._minAgenticIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minAgenticIndexInput() {
    return this._minAgenticIndex;
  }

  // min_coding_agent_index - computed: false, optional: true, required: false
  private _minCodingAgentIndex?: number; 
  public get minCodingAgentIndex() {
    return this.getNumberAttribute('min_coding_agent_index');
  }
  public set minCodingAgentIndex(value: number) {
    this._minCodingAgentIndex = value;
  }
  public resetMinCodingAgentIndex() {
    this._minCodingAgentIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minCodingAgentIndexInput() {
    return this._minCodingAgentIndex;
  }

  // min_coding_index - computed: false, optional: true, required: false
  private _minCodingIndex?: number; 
  public get minCodingIndex() {
    return this.getNumberAttribute('min_coding_index');
  }
  public set minCodingIndex(value: number) {
    this._minCodingIndex = value;
  }
  public resetMinCodingIndex() {
    this._minCodingIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minCodingIndexInput() {
    return this._minCodingIndex;
  }

  // min_cyber_index - computed: false, optional: true, required: false
  private _minCyberIndex?: number; 
  public get minCyberIndex() {
    return this.getNumberAttribute('min_cyber_index');
  }
  public set minCyberIndex(value: number) {
    this._minCyberIndex = value;
  }
  public resetMinCyberIndex() {
    this._minCyberIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minCyberIndexInput() {
    return this._minCyberIndex;
  }

  // min_decision_index - computed: false, optional: true, required: false
  private _minDecisionIndex?: number; 
  public get minDecisionIndex() {
    return this.getNumberAttribute('min_decision_index');
  }
  public set minDecisionIndex(value: number) {
    this._minDecisionIndex = value;
  }
  public resetMinDecisionIndex() {
    this._minDecisionIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minDecisionIndexInput() {
    return this._minDecisionIndex;
  }

  // min_economics_index - computed: false, optional: true, required: false
  private _minEconomicsIndex?: number; 
  public get minEconomicsIndex() {
    return this.getNumberAttribute('min_economics_index');
  }
  public set minEconomicsIndex(value: number) {
    this._minEconomicsIndex = value;
  }
  public resetMinEconomicsIndex() {
    this._minEconomicsIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minEconomicsIndexInput() {
    return this._minEconomicsIndex;
  }

  // min_engineering_index - computed: false, optional: true, required: false
  private _minEngineeringIndex?: number; 
  public get minEngineeringIndex() {
    return this.getNumberAttribute('min_engineering_index');
  }
  public set minEngineeringIndex(value: number) {
    this._minEngineeringIndex = value;
  }
  public resetMinEngineeringIndex() {
    this._minEngineeringIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minEngineeringIndexInput() {
    return this._minEngineeringIndex;
  }

  // min_finance_and_accounting_index - computed: false, optional: true, required: false
  private _minFinanceAndAccountingIndex?: number; 
  public get minFinanceAndAccountingIndex() {
    return this.getNumberAttribute('min_finance_and_accounting_index');
  }
  public set minFinanceAndAccountingIndex(value: number) {
    this._minFinanceAndAccountingIndex = value;
  }
  public resetMinFinanceAndAccountingIndex() {
    this._minFinanceAndAccountingIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minFinanceAndAccountingIndexInput() {
    return this._minFinanceAndAccountingIndex;
  }

  // min_healthcare_and_medical_index - computed: false, optional: true, required: false
  private _minHealthcareAndMedicalIndex?: number; 
  public get minHealthcareAndMedicalIndex() {
    return this.getNumberAttribute('min_healthcare_and_medical_index');
  }
  public set minHealthcareAndMedicalIndex(value: number) {
    this._minHealthcareAndMedicalIndex = value;
  }
  public resetMinHealthcareAndMedicalIndex() {
    this._minHealthcareAndMedicalIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minHealthcareAndMedicalIndexInput() {
    return this._minHealthcareAndMedicalIndex;
  }

  // min_intelligence_index - computed: false, optional: true, required: false
  private _minIntelligenceIndex?: number; 
  public get minIntelligenceIndex() {
    return this.getNumberAttribute('min_intelligence_index');
  }
  public set minIntelligenceIndex(value: number) {
    this._minIntelligenceIndex = value;
  }
  public resetMinIntelligenceIndex() {
    this._minIntelligenceIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minIntelligenceIndexInput() {
    return this._minIntelligenceIndex;
  }

  // min_legal_index - computed: false, optional: true, required: false
  private _minLegalIndex?: number; 
  public get minLegalIndex() {
    return this.getNumberAttribute('min_legal_index');
  }
  public set minLegalIndex(value: number) {
    this._minLegalIndex = value;
  }
  public resetMinLegalIndex() {
    this._minLegalIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minLegalIndexInput() {
    return this._minLegalIndex;
  }

  // min_multilingual_index - computed: false, optional: true, required: false
  private _minMultilingualIndex?: number; 
  public get minMultilingualIndex() {
    return this.getNumberAttribute('min_multilingual_index');
  }
  public set minMultilingualIndex(value: number) {
    this._minMultilingualIndex = value;
  }
  public resetMinMultilingualIndex() {
    this._minMultilingualIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minMultilingualIndexInput() {
    return this._minMultilingualIndex;
  }

  // min_openness_index - computed: false, optional: true, required: false
  private _minOpennessIndex?: number; 
  public get minOpennessIndex() {
    return this.getNumberAttribute('min_openness_index');
  }
  public set minOpennessIndex(value: number) {
    this._minOpennessIndex = value;
  }
  public resetMinOpennessIndex() {
    this._minOpennessIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minOpennessIndexInput() {
    return this._minOpennessIndex;
  }

  // min_output_price - computed: false, optional: true, required: false
  private _minOutputPrice?: number; 
  public get minOutputPrice() {
    return this.getNumberAttribute('min_output_price');
  }
  public set minOutputPrice(value: number) {
    this._minOutputPrice = value;
  }
  public resetMinOutputPrice() {
    this._minOutputPrice = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minOutputPriceInput() {
    return this._minOutputPrice;
  }

  // min_price - computed: false, optional: true, required: false
  private _minPrice?: number; 
  public get minPrice() {
    return this.getNumberAttribute('min_price');
  }
  public set minPrice(value: number) {
    this._minPrice = value;
  }
  public resetMinPrice() {
    this._minPrice = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minPriceInput() {
    return this._minPrice;
  }

  // min_strategy_and_ops_index - computed: false, optional: true, required: false
  private _minStrategyAndOpsIndex?: number; 
  public get minStrategyAndOpsIndex() {
    return this.getNumberAttribute('min_strategy_and_ops_index');
  }
  public set minStrategyAndOpsIndex(value: number) {
    this._minStrategyAndOpsIndex = value;
  }
  public resetMinStrategyAndOpsIndex() {
    this._minStrategyAndOpsIndex = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minStrategyAndOpsIndexInput() {
    return this._minStrategyAndOpsIndex;
  }

  // min_tool_success_rate - computed: false, optional: true, required: false
  private _minToolSuccessRate?: number; 
  public get minToolSuccessRate() {
    return this.getNumberAttribute('min_tool_success_rate');
  }
  public set minToolSuccessRate(value: number) {
    this._minToolSuccessRate = value;
  }
  public resetMinToolSuccessRate() {
    this._minToolSuccessRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minToolSuccessRateInput() {
    return this._minToolSuccessRate;
  }

  // model_authors - computed: false, optional: true, required: false
  private _modelAuthors?: string; 
  public get modelAuthors() {
    return this.getStringAttribute('model_authors');
  }
  public set modelAuthors(value: string) {
    this._modelAuthors = value;
  }
  public resetModelAuthors() {
    this._modelAuthors = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelAuthorsInput() {
    return this._modelAuthors;
  }

  // output_modalities - computed: false, optional: true, required: false
  private _outputModalities?: string; 
  public get outputModalities() {
    return this.getStringAttribute('output_modalities');
  }
  public set outputModalities(value: string) {
    this._outputModalities = value;
  }
  public resetOutputModalities() {
    this._outputModalities = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get outputModalitiesInput() {
    return this._outputModalities;
  }

  // providers - computed: false, optional: true, required: false
  private _providers?: string; 
  public get providers() {
    return this.getStringAttribute('providers');
  }
  public set providers(value: string) {
    this._providers = value;
  }
  public resetProviders() {
    this._providers = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providersInput() {
    return this._providers;
  }

  // q - computed: false, optional: true, required: false
  private _q?: string; 
  public get q() {
    return this.getStringAttribute('q');
  }
  public set q(value: string) {
    this._q = value;
  }
  public resetQ() {
    this._q = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get qInput() {
    return this._q;
  }

  // region - computed: false, optional: true, required: false
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  public resetRegion() {
    this._region = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // sort - computed: false, optional: true, required: false
  private _sort?: string; 
  public get sort() {
    return this.getStringAttribute('sort');
  }
  public set sort(value: string) {
    this._sort = value;
  }
  public resetSort() {
    this._sort = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sortInput() {
    return this._sort;
  }

  // supported_parameters - computed: false, optional: true, required: false
  private _supportedParameters?: string; 
  public get supportedParameters() {
    return this.getStringAttribute('supported_parameters');
  }
  public set supportedParameters(value: string) {
    this._supportedParameters = value;
  }
  public resetSupportedParameters() {
    this._supportedParameters = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get supportedParametersInput() {
    return this._supportedParameters;
  }

  // total_count - computed: true, optional: false, required: false
  public get totalCount() {
    return this.getNumberAttribute('total_count');
  }

  // use_rss - computed: false, optional: true, required: false
  private _useRss?: string; 
  public get useRss() {
    return this.getStringAttribute('use_rss');
  }
  public set useRss(value: string) {
    this._useRss = value;
  }
  public resetUseRss() {
    this._useRss = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get useRssInput() {
    return this._useRss;
  }

  // use_rss_chat_links - computed: false, optional: true, required: false
  private _useRssChatLinks?: string; 
  public get useRssChatLinks() {
    return this.getStringAttribute('use_rss_chat_links');
  }
  public set useRssChatLinks(value: string) {
    this._useRssChatLinks = value;
  }
  public resetUseRssChatLinks() {
    this._useRssChatLinks = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get useRssChatLinksInput() {
    return this._useRssChatLinks;
  }

  // zdr - computed: false, optional: true, required: false
  private _zdr?: string; 
  public get zdr() {
    return this.getStringAttribute('zdr');
  }
  public set zdr(value: string) {
    this._zdr = value;
  }
  public resetZdr() {
    this._zdr = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get zdrInput() {
    return this._zdr;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      arch: cdktf.stringToTerraform(this._arch),
      category: cdktf.stringToTerraform(this._category),
      context: cdktf.numberToTerraform(this._context),
      distillable: cdktf.stringToTerraform(this._distillable),
      endpoints: cdktf.stringToTerraform(this._endpoints),
      input_modalities: cdktf.stringToTerraform(this._inputModalities),
      max_age_days: cdktf.numberToTerraform(this._maxAgeDays),
      max_agentic_index: cdktf.numberToTerraform(this._maxAgenticIndex),
      max_coding_agent_index: cdktf.numberToTerraform(this._maxCodingAgentIndex),
      max_coding_index: cdktf.numberToTerraform(this._maxCodingIndex),
      max_cyber_index: cdktf.numberToTerraform(this._maxCyberIndex),
      max_decision_index: cdktf.numberToTerraform(this._maxDecisionIndex),
      max_economics_index: cdktf.numberToTerraform(this._maxEconomicsIndex),
      max_engineering_index: cdktf.numberToTerraform(this._maxEngineeringIndex),
      max_finance_and_accounting_index: cdktf.numberToTerraform(this._maxFinanceAndAccountingIndex),
      max_healthcare_and_medical_index: cdktf.numberToTerraform(this._maxHealthcareAndMedicalIndex),
      max_intelligence_index: cdktf.numberToTerraform(this._maxIntelligenceIndex),
      max_legal_index: cdktf.numberToTerraform(this._maxLegalIndex),
      max_multilingual_index: cdktf.numberToTerraform(this._maxMultilingualIndex),
      max_openness_index: cdktf.numberToTerraform(this._maxOpennessIndex),
      max_output_price: cdktf.numberToTerraform(this._maxOutputPrice),
      max_price: cdktf.numberToTerraform(this._maxPrice),
      max_strategy_and_ops_index: cdktf.numberToTerraform(this._maxStrategyAndOpsIndex),
      max_tool_success_rate: cdktf.numberToTerraform(this._maxToolSuccessRate),
      min_age_days: cdktf.numberToTerraform(this._minAgeDays),
      min_agentic_index: cdktf.numberToTerraform(this._minAgenticIndex),
      min_coding_agent_index: cdktf.numberToTerraform(this._minCodingAgentIndex),
      min_coding_index: cdktf.numberToTerraform(this._minCodingIndex),
      min_cyber_index: cdktf.numberToTerraform(this._minCyberIndex),
      min_decision_index: cdktf.numberToTerraform(this._minDecisionIndex),
      min_economics_index: cdktf.numberToTerraform(this._minEconomicsIndex),
      min_engineering_index: cdktf.numberToTerraform(this._minEngineeringIndex),
      min_finance_and_accounting_index: cdktf.numberToTerraform(this._minFinanceAndAccountingIndex),
      min_healthcare_and_medical_index: cdktf.numberToTerraform(this._minHealthcareAndMedicalIndex),
      min_intelligence_index: cdktf.numberToTerraform(this._minIntelligenceIndex),
      min_legal_index: cdktf.numberToTerraform(this._minLegalIndex),
      min_multilingual_index: cdktf.numberToTerraform(this._minMultilingualIndex),
      min_openness_index: cdktf.numberToTerraform(this._minOpennessIndex),
      min_output_price: cdktf.numberToTerraform(this._minOutputPrice),
      min_price: cdktf.numberToTerraform(this._minPrice),
      min_strategy_and_ops_index: cdktf.numberToTerraform(this._minStrategyAndOpsIndex),
      min_tool_success_rate: cdktf.numberToTerraform(this._minToolSuccessRate),
      model_authors: cdktf.stringToTerraform(this._modelAuthors),
      output_modalities: cdktf.stringToTerraform(this._outputModalities),
      providers: cdktf.stringToTerraform(this._providers),
      q: cdktf.stringToTerraform(this._q),
      region: cdktf.stringToTerraform(this._region),
      sort: cdktf.stringToTerraform(this._sort),
      supported_parameters: cdktf.stringToTerraform(this._supportedParameters),
      use_rss: cdktf.stringToTerraform(this._useRss),
      use_rss_chat_links: cdktf.stringToTerraform(this._useRssChatLinks),
      zdr: cdktf.stringToTerraform(this._zdr),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      arch: {
        value: cdktf.stringToHclTerraform(this._arch),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      category: {
        value: cdktf.stringToHclTerraform(this._category),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      context: {
        value: cdktf.numberToHclTerraform(this._context),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      distillable: {
        value: cdktf.stringToHclTerraform(this._distillable),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      endpoints: {
        value: cdktf.stringToHclTerraform(this._endpoints),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      input_modalities: {
        value: cdktf.stringToHclTerraform(this._inputModalities),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      max_age_days: {
        value: cdktf.numberToHclTerraform(this._maxAgeDays),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_agentic_index: {
        value: cdktf.numberToHclTerraform(this._maxAgenticIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_coding_agent_index: {
        value: cdktf.numberToHclTerraform(this._maxCodingAgentIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_coding_index: {
        value: cdktf.numberToHclTerraform(this._maxCodingIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_cyber_index: {
        value: cdktf.numberToHclTerraform(this._maxCyberIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_decision_index: {
        value: cdktf.numberToHclTerraform(this._maxDecisionIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_economics_index: {
        value: cdktf.numberToHclTerraform(this._maxEconomicsIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_engineering_index: {
        value: cdktf.numberToHclTerraform(this._maxEngineeringIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_finance_and_accounting_index: {
        value: cdktf.numberToHclTerraform(this._maxFinanceAndAccountingIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_healthcare_and_medical_index: {
        value: cdktf.numberToHclTerraform(this._maxHealthcareAndMedicalIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_intelligence_index: {
        value: cdktf.numberToHclTerraform(this._maxIntelligenceIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_legal_index: {
        value: cdktf.numberToHclTerraform(this._maxLegalIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_multilingual_index: {
        value: cdktf.numberToHclTerraform(this._maxMultilingualIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_openness_index: {
        value: cdktf.numberToHclTerraform(this._maxOpennessIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_output_price: {
        value: cdktf.numberToHclTerraform(this._maxOutputPrice),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_price: {
        value: cdktf.numberToHclTerraform(this._maxPrice),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_strategy_and_ops_index: {
        value: cdktf.numberToHclTerraform(this._maxStrategyAndOpsIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      max_tool_success_rate: {
        value: cdktf.numberToHclTerraform(this._maxToolSuccessRate),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_age_days: {
        value: cdktf.numberToHclTerraform(this._minAgeDays),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_agentic_index: {
        value: cdktf.numberToHclTerraform(this._minAgenticIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_coding_agent_index: {
        value: cdktf.numberToHclTerraform(this._minCodingAgentIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_coding_index: {
        value: cdktf.numberToHclTerraform(this._minCodingIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_cyber_index: {
        value: cdktf.numberToHclTerraform(this._minCyberIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_decision_index: {
        value: cdktf.numberToHclTerraform(this._minDecisionIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_economics_index: {
        value: cdktf.numberToHclTerraform(this._minEconomicsIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_engineering_index: {
        value: cdktf.numberToHclTerraform(this._minEngineeringIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_finance_and_accounting_index: {
        value: cdktf.numberToHclTerraform(this._minFinanceAndAccountingIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_healthcare_and_medical_index: {
        value: cdktf.numberToHclTerraform(this._minHealthcareAndMedicalIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_intelligence_index: {
        value: cdktf.numberToHclTerraform(this._minIntelligenceIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_legal_index: {
        value: cdktf.numberToHclTerraform(this._minLegalIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_multilingual_index: {
        value: cdktf.numberToHclTerraform(this._minMultilingualIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_openness_index: {
        value: cdktf.numberToHclTerraform(this._minOpennessIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_output_price: {
        value: cdktf.numberToHclTerraform(this._minOutputPrice),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_price: {
        value: cdktf.numberToHclTerraform(this._minPrice),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_strategy_and_ops_index: {
        value: cdktf.numberToHclTerraform(this._minStrategyAndOpsIndex),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      min_tool_success_rate: {
        value: cdktf.numberToHclTerraform(this._minToolSuccessRate),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      model_authors: {
        value: cdktf.stringToHclTerraform(this._modelAuthors),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      output_modalities: {
        value: cdktf.stringToHclTerraform(this._outputModalities),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      providers: {
        value: cdktf.stringToHclTerraform(this._providers),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      q: {
        value: cdktf.stringToHclTerraform(this._q),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      region: {
        value: cdktf.stringToHclTerraform(this._region),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      sort: {
        value: cdktf.stringToHclTerraform(this._sort),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      supported_parameters: {
        value: cdktf.stringToHclTerraform(this._supportedParameters),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      use_rss: {
        value: cdktf.stringToHclTerraform(this._useRss),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      use_rss_chat_links: {
        value: cdktf.stringToHclTerraform(this._useRssChatLinks),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      zdr: {
        value: cdktf.stringToHclTerraform(this._zdr),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
