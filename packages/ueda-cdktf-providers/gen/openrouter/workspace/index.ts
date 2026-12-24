// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface WorkspaceConfig extends cdktf.TerraformMetaArguments {
  /**
  * Required to delete the default workspace. Deleting it permanently disables the account’s unscoped inference API keys (management/provisioning keys are retained) and its budgets, guardrails, classifiers, and broadcast destinations. Ignored for non-default workspaces. must be one of ["true", "false"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#confirm_default_workspace_deletion Workspace#confirm_default_workspace_deletion}
  */
  readonly confirmDefaultWorkspaceDeletion?: string;
  /**
  * Default image model for this workspace
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#default_image_model Workspace#default_image_model}
  */
  readonly defaultImageModel?: string;
  /**
  * Default provider sort preference (price, throughput, latency, exacto)
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#default_provider_sort Workspace#default_provider_sort}
  */
  readonly defaultProviderSort?: string;
  /**
  * Default text model for this workspace
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#default_text_model Workspace#default_text_model}
  */
  readonly defaultTextModel?: string;
  /**
  * Description of the workspace
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#description Workspace#description}
  */
  readonly description?: string;
  /**
  * OpenRouter server tools that requests in this workspace may not invoke. Requests naming a disabled tool are rejected with 403. An empty array or null clears the list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#disabled_server_tools Workspace#disabled_server_tools}
  */
  readonly disabledServerTools?: string[];
  /**
  * Optional array of API key IDs to filter I/O logging. Read-only for management keys: any value other than the default returns 403. Change it in the OpenRouter dashboard.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#io_logging_api_key_ids Workspace#io_logging_api_key_ids}
  */
  readonly ioLoggingApiKeyIds?: number[];
  /**
  * Sampling rate for I/O logging (0.0001-1). Read-only for management keys: any value other than the default returns 403. Change it in the OpenRouter dashboard.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#io_logging_sampling_rate Workspace#io_logging_sampling_rate}
  */
  readonly ioLoggingSamplingRate?: number;
  /**
  * Whether data discount logging is enabled. Read-only for management keys: any value other than the default returns 403. Change it in the OpenRouter dashboard.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#is_data_discount_logging_enabled Workspace#is_data_discount_logging_enabled}
  */
  readonly isDataDiscountLoggingEnabled?: boolean | cdktf.IResolvable;
  /**
  * Whether broadcast is enabled
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#is_observability_broadcast_enabled Workspace#is_observability_broadcast_enabled}
  */
  readonly isObservabilityBroadcastEnabled?: boolean | cdktf.IResolvable;
  /**
  * Whether private logging is enabled. Read-only for management keys: any value other than the default returns 403. Change it in the OpenRouter dashboard.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#is_observability_io_logging_enabled Workspace#is_observability_io_logging_enabled}
  */
  readonly isObservabilityIoLoggingEnabled?: boolean | cdktf.IResolvable;
  /**
  * Name for the new workspace
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#name Workspace#name}
  */
  readonly name: string;
  /**
  * URL-friendly slug (lowercase alphanumeric segments separated by single hyphens, no leading/trailing hyphens)
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#slug Workspace#slug}
  */
  readonly slug: string;
}
export interface WorkspaceApiKeyTagPolicy {
}

export function workspaceApiKeyTagPolicyToTerraform(struct?: WorkspaceApiKeyTagPolicy): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
  }
}


export function workspaceApiKeyTagPolicyToHclTerraform(struct?: WorkspaceApiKeyTagPolicy): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
  };
  return attrs;
}

export class WorkspaceApiKeyTagPolicyOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkspaceApiKeyTagPolicy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkspaceApiKeyTagPolicy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // effective_required_tag_keys - computed: true, optional: false, required: false
  public get effectiveRequiredTagKeys() {
    return this.getListAttribute('effective_required_tag_keys');
  }

  // is_admin_defined_keys_only - computed: true, optional: false, required: false
  public get isAdminDefinedKeysOnly() {
    return this.getBooleanAttribute('is_admin_defined_keys_only');
  }

  // is_tags_required_on_new_keys - computed: true, optional: false, required: false
  public get isTagsRequiredOnNewKeys() {
    return this.getBooleanAttribute('is_tags_required_on_new_keys');
  }

  // required_tag_keys - computed: true, optional: false, required: false
  public get requiredTagKeys() {
    return this.getListAttribute('required_tag_keys');
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace openrouter_workspace}
*/
export class Workspace extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_workspace";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a Workspace resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the Workspace to import
  * @param importFromId The id of the existing Workspace that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the Workspace to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_workspace", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/workspace openrouter_workspace} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options WorkspaceConfig
  */
  public constructor(scope: Construct, id: string, config: WorkspaceConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_workspace',
      terraformGeneratorMetadata: {
        providerName: 'openrouter',
        providerVersion: '0.3.511'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._confirmDefaultWorkspaceDeletion = config.confirmDefaultWorkspaceDeletion;
    this._defaultImageModel = config.defaultImageModel;
    this._defaultProviderSort = config.defaultProviderSort;
    this._defaultTextModel = config.defaultTextModel;
    this._description = config.description;
    this._disabledServerTools = config.disabledServerTools;
    this._ioLoggingApiKeyIds = config.ioLoggingApiKeyIds;
    this._ioLoggingSamplingRate = config.ioLoggingSamplingRate;
    this._isDataDiscountLoggingEnabled = config.isDataDiscountLoggingEnabled;
    this._isObservabilityBroadcastEnabled = config.isObservabilityBroadcastEnabled;
    this._isObservabilityIoLoggingEnabled = config.isObservabilityIoLoggingEnabled;
    this._name = config.name;
    this._slug = config.slug;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // api_key_tag_policy - computed: true, optional: false, required: false
  private _apiKeyTagPolicy = new WorkspaceApiKeyTagPolicyOutputReference(this, "api_key_tag_policy");
  public get apiKeyTagPolicy() {
    return this._apiKeyTagPolicy;
  }

  // confirm_default_workspace_deletion - computed: false, optional: true, required: false
  private _confirmDefaultWorkspaceDeletion?: string; 
  public get confirmDefaultWorkspaceDeletion() {
    return this.getStringAttribute('confirm_default_workspace_deletion');
  }
  public set confirmDefaultWorkspaceDeletion(value: string) {
    this._confirmDefaultWorkspaceDeletion = value;
  }
  public resetConfirmDefaultWorkspaceDeletion() {
    this._confirmDefaultWorkspaceDeletion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get confirmDefaultWorkspaceDeletionInput() {
    return this._confirmDefaultWorkspaceDeletion;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // created_by - computed: true, optional: false, required: false
  public get createdBy() {
    return this.getStringAttribute('created_by');
  }

  // default_guardrail_id - computed: true, optional: false, required: false
  public get defaultGuardrailId() {
    return this.getStringAttribute('default_guardrail_id');
  }

  // default_image_model - computed: true, optional: true, required: false
  private _defaultImageModel?: string; 
  public get defaultImageModel() {
    return this.getStringAttribute('default_image_model');
  }
  public set defaultImageModel(value: string) {
    this._defaultImageModel = value;
  }
  public resetDefaultImageModel() {
    this._defaultImageModel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultImageModelInput() {
    return this._defaultImageModel;
  }

  // default_provider_sort - computed: true, optional: true, required: false
  private _defaultProviderSort?: string; 
  public get defaultProviderSort() {
    return this.getStringAttribute('default_provider_sort');
  }
  public set defaultProviderSort(value: string) {
    this._defaultProviderSort = value;
  }
  public resetDefaultProviderSort() {
    this._defaultProviderSort = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultProviderSortInput() {
    return this._defaultProviderSort;
  }

  // default_text_model - computed: true, optional: true, required: false
  private _defaultTextModel?: string; 
  public get defaultTextModel() {
    return this.getStringAttribute('default_text_model');
  }
  public set defaultTextModel(value: string) {
    this._defaultTextModel = value;
  }
  public resetDefaultTextModel() {
    this._defaultTextModel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultTextModelInput() {
    return this._defaultTextModel;
  }

  // description - computed: true, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // disabled_server_tools - computed: true, optional: true, required: false
  private _disabledServerTools?: string[]; 
  public get disabledServerTools() {
    return this.getListAttribute('disabled_server_tools');
  }
  public set disabledServerTools(value: string[]) {
    this._disabledServerTools = value;
  }
  public resetDisabledServerTools() {
    this._disabledServerTools = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get disabledServerToolsInput() {
    return this._disabledServerTools;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // include_byok_in_budgets - computed: true, optional: false, required: false
  public get includeByokInBudgets() {
    return this.getBooleanAttribute('include_byok_in_budgets');
  }

  // io_logging_api_key_ids - computed: true, optional: true, required: false
  private _ioLoggingApiKeyIds?: number[]; 
  public get ioLoggingApiKeyIds() {
    return this.getNumberListAttribute('io_logging_api_key_ids');
  }
  public set ioLoggingApiKeyIds(value: number[]) {
    this._ioLoggingApiKeyIds = value;
  }
  public resetIoLoggingApiKeyIds() {
    this._ioLoggingApiKeyIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ioLoggingApiKeyIdsInput() {
    return this._ioLoggingApiKeyIds;
  }

  // io_logging_sampling_rate - computed: true, optional: true, required: false
  private _ioLoggingSamplingRate?: number; 
  public get ioLoggingSamplingRate() {
    return this.getNumberAttribute('io_logging_sampling_rate');
  }
  public set ioLoggingSamplingRate(value: number) {
    this._ioLoggingSamplingRate = value;
  }
  public resetIoLoggingSamplingRate() {
    this._ioLoggingSamplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ioLoggingSamplingRateInput() {
    return this._ioLoggingSamplingRate;
  }

  // is_data_discount_logging_enabled - computed: true, optional: true, required: false
  private _isDataDiscountLoggingEnabled?: boolean | cdktf.IResolvable; 
  public get isDataDiscountLoggingEnabled() {
    return this.getBooleanAttribute('is_data_discount_logging_enabled');
  }
  public set isDataDiscountLoggingEnabled(value: boolean | cdktf.IResolvable) {
    this._isDataDiscountLoggingEnabled = value;
  }
  public resetIsDataDiscountLoggingEnabled() {
    this._isDataDiscountLoggingEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isDataDiscountLoggingEnabledInput() {
    return this._isDataDiscountLoggingEnabled;
  }

  // is_observability_broadcast_enabled - computed: true, optional: true, required: false
  private _isObservabilityBroadcastEnabled?: boolean | cdktf.IResolvable; 
  public get isObservabilityBroadcastEnabled() {
    return this.getBooleanAttribute('is_observability_broadcast_enabled');
  }
  public set isObservabilityBroadcastEnabled(value: boolean | cdktf.IResolvable) {
    this._isObservabilityBroadcastEnabled = value;
  }
  public resetIsObservabilityBroadcastEnabled() {
    this._isObservabilityBroadcastEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isObservabilityBroadcastEnabledInput() {
    return this._isObservabilityBroadcastEnabled;
  }

  // is_observability_io_logging_enabled - computed: true, optional: true, required: false
  private _isObservabilityIoLoggingEnabled?: boolean | cdktf.IResolvable; 
  public get isObservabilityIoLoggingEnabled() {
    return this.getBooleanAttribute('is_observability_io_logging_enabled');
  }
  public set isObservabilityIoLoggingEnabled(value: boolean | cdktf.IResolvable) {
    this._isObservabilityIoLoggingEnabled = value;
  }
  public resetIsObservabilityIoLoggingEnabled() {
    this._isObservabilityIoLoggingEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isObservabilityIoLoggingEnabledInput() {
    return this._isObservabilityIoLoggingEnabled;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // shadow_api_key_hash - computed: true, optional: false, required: false
  public get shadowApiKeyHash() {
    return this.getStringAttribute('shadow_api_key_hash');
  }

  // slug - computed: false, optional: false, required: true
  private _slug?: string; 
  public get slug() {
    return this.getStringAttribute('slug');
  }
  public set slug(value: string) {
    this._slug = value;
  }
  // Temporarily expose input value. Use with caution.
  public get slugInput() {
    return this._slug;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      confirm_default_workspace_deletion: cdktf.stringToTerraform(this._confirmDefaultWorkspaceDeletion),
      default_image_model: cdktf.stringToTerraform(this._defaultImageModel),
      default_provider_sort: cdktf.stringToTerraform(this._defaultProviderSort),
      default_text_model: cdktf.stringToTerraform(this._defaultTextModel),
      description: cdktf.stringToTerraform(this._description),
      disabled_server_tools: cdktf.listMapper(cdktf.stringToTerraform, false)(this._disabledServerTools),
      io_logging_api_key_ids: cdktf.listMapper(cdktf.numberToTerraform, false)(this._ioLoggingApiKeyIds),
      io_logging_sampling_rate: cdktf.numberToTerraform(this._ioLoggingSamplingRate),
      is_data_discount_logging_enabled: cdktf.booleanToTerraform(this._isDataDiscountLoggingEnabled),
      is_observability_broadcast_enabled: cdktf.booleanToTerraform(this._isObservabilityBroadcastEnabled),
      is_observability_io_logging_enabled: cdktf.booleanToTerraform(this._isObservabilityIoLoggingEnabled),
      name: cdktf.stringToTerraform(this._name),
      slug: cdktf.stringToTerraform(this._slug),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      confirm_default_workspace_deletion: {
        value: cdktf.stringToHclTerraform(this._confirmDefaultWorkspaceDeletion),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      default_image_model: {
        value: cdktf.stringToHclTerraform(this._defaultImageModel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      default_provider_sort: {
        value: cdktf.stringToHclTerraform(this._defaultProviderSort),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      default_text_model: {
        value: cdktf.stringToHclTerraform(this._defaultTextModel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      description: {
        value: cdktf.stringToHclTerraform(this._description),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      disabled_server_tools: {
        value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(this._disabledServerTools),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      io_logging_api_key_ids: {
        value: cdktf.listMapperHcl(cdktf.numberToHclTerraform, false)(this._ioLoggingApiKeyIds),
        isBlock: false,
        type: "list",
        storageClassType: "numberList",
      },
      io_logging_sampling_rate: {
        value: cdktf.numberToHclTerraform(this._ioLoggingSamplingRate),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      is_data_discount_logging_enabled: {
        value: cdktf.booleanToHclTerraform(this._isDataDiscountLoggingEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      is_observability_broadcast_enabled: {
        value: cdktf.booleanToHclTerraform(this._isObservabilityBroadcastEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      is_observability_io_logging_enabled: {
        value: cdktf.booleanToHclTerraform(this._isObservabilityIoLoggingEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      name: {
        value: cdktf.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      slug: {
        value: cdktf.stringToHclTerraform(this._slug),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
