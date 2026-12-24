// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface GuardrailPolicyCapacityConfig extends cdktf.TerraformMetaArguments {
  /**
  * API key hashes
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#api_key_hashes GuardrailPolicyCapacity#api_key_hashes}
  */
  readonly apiKeyHashes?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#config GuardrailPolicyCapacity#config}
  */
  readonly config: GuardrailPolicyCapacityConfigA;
  /**
  * Make this the workspace default for its policy type. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#is_workspace_default GuardrailPolicyCapacity#is_workspace_default}
  */
  readonly isWorkspaceDefault?: boolean | cdktf.IResolvable;
  /**
  * Organization member user IDs
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#member_ids GuardrailPolicyCapacity#member_ids}
  */
  readonly memberIds?: string[];
  /**
  * When creating a new workspace default, also move the replaced default policy's explicit member and API key assignments onto this policy. Defaults to `false`. Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#move_existing_assignments GuardrailPolicyCapacity#move_existing_assignments}
  */
  readonly moveExistingAssignments?: boolean | cdktf.IResolvable;
  /**
  * Policy name
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#name GuardrailPolicyCapacity#name}
  */
  readonly name: string;
  /**
  * API keys that should not inherit the policy when it is the workspace default
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#opted_out_api_key_hashes GuardrailPolicyCapacity#opted_out_api_key_hashes}
  */
  readonly optedOutApiKeyHashes?: string[];
  /**
  * Members that should not inherit the policy when it is the workspace default
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#opted_out_member_ids GuardrailPolicyCapacity#opted_out_member_ids}
  */
  readonly optedOutMemberIds?: string[];
  /**
  * must be "rate_limit"; Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#policy_type GuardrailPolicyCapacity#policy_type}
  */
  readonly policyType: string;
  /**
  * Workspace the policy belongs to. Required for an organization management key; a workspace-scoped key defaults to its own workspace and gets 403 for any other.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#workspace_id GuardrailPolicyCapacity#workspace_id}
  */
  readonly workspaceId?: string;
}
export interface GuardrailPolicyCapacityConfigLimitsModels {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#array_of_str GuardrailPolicyCapacity#array_of_str}
  */
  readonly arrayOfStr?: string[];
  /**
  * Apply this limit to every model. must be "all"
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#models_enum GuardrailPolicyCapacity#models_enum}
  */
  readonly modelsEnum?: string;
}

export function guardrailPolicyCapacityConfigLimitsModelsToTerraform(struct?: GuardrailPolicyCapacityConfigLimitsModels | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    array_of_str: cdktf.listMapper(cdktf.stringToTerraform, false)(struct!.arrayOfStr),
    models_enum: cdktf.stringToTerraform(struct!.modelsEnum),
  }
}


export function guardrailPolicyCapacityConfigLimitsModelsToHclTerraform(struct?: GuardrailPolicyCapacityConfigLimitsModels | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    array_of_str: {
      value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(struct!.arrayOfStr),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    models_enum: {
      value: cdktf.stringToHclTerraform(struct!.modelsEnum),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyCapacityConfigLimitsModelsOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyCapacityConfigLimitsModels | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._arrayOfStr !== undefined) {
      hasAnyValues = true;
      internalValueResult.arrayOfStr = this._arrayOfStr;
    }
    if (this._modelsEnum !== undefined) {
      hasAnyValues = true;
      internalValueResult.modelsEnum = this._modelsEnum;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyCapacityConfigLimitsModels | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._arrayOfStr = undefined;
      this._modelsEnum = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._arrayOfStr = value.arrayOfStr;
      this._modelsEnum = value.modelsEnum;
    }
  }

  // array_of_str - computed: true, optional: true, required: false
  private _arrayOfStr?: string[]; 
  public get arrayOfStr() {
    return this.getListAttribute('array_of_str');
  }
  public set arrayOfStr(value: string[]) {
    this._arrayOfStr = value;
  }
  public resetArrayOfStr() {
    this._arrayOfStr = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get arrayOfStrInput() {
    return this._arrayOfStr;
  }

  // models_enum - computed: true, optional: true, required: false
  private _modelsEnum?: string; 
  public get modelsEnum() {
    return this.getStringAttribute('models_enum');
  }
  public set modelsEnum(value: string) {
    this._modelsEnum = value;
  }
  public resetModelsEnum() {
    this._modelsEnum = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelsEnumInput() {
    return this._modelsEnum;
  }
}
export interface GuardrailPolicyCapacityConfigLimits {
  /**
  * Bucket capacity and per-minute refill rate. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#limit GuardrailPolicyCapacity#limit}
  */
  readonly limit?: number;
  /**
  * Either `"all"` to cover every model or a non-empty list of exact model slugs. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#models GuardrailPolicyCapacity#models}
  */
  readonly models?: GuardrailPolicyCapacityConfigLimitsModels;
  /**
  * Rate-limit unit: per-minute tokens (`tokens`) or requests (`requests`). Not Null; must be one of ["tokens", "requests"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#unit GuardrailPolicyCapacity#unit}
  */
  readonly unit?: string;
}

export function guardrailPolicyCapacityConfigLimitsToTerraform(struct?: GuardrailPolicyCapacityConfigLimits | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    limit: cdktf.numberToTerraform(struct!.limit),
    models: guardrailPolicyCapacityConfigLimitsModelsToTerraform(struct!.models),
    unit: cdktf.stringToTerraform(struct!.unit),
  }
}


export function guardrailPolicyCapacityConfigLimitsToHclTerraform(struct?: GuardrailPolicyCapacityConfigLimits | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    limit: {
      value: cdktf.numberToHclTerraform(struct!.limit),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    models: {
      value: guardrailPolicyCapacityConfigLimitsModelsToHclTerraform(struct!.models),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyCapacityConfigLimitsModels",
    },
    unit: {
      value: cdktf.stringToHclTerraform(struct!.unit),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyCapacityConfigLimitsOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): GuardrailPolicyCapacityConfigLimits | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._models?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.models = this._models?.internalValue;
    }
    if (this._unit !== undefined) {
      hasAnyValues = true;
      internalValueResult.unit = this._unit;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyCapacityConfigLimits | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._limit = undefined;
      this._models.internalValue = undefined;
      this._unit = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._limit = value.limit;
      this._models.internalValue = value.models;
      this._unit = value.unit;
    }
  }

  // limit - computed: true, optional: true, required: false
  private _limit?: number; 
  public get limit() {
    return this.getNumberAttribute('limit');
  }
  public set limit(value: number) {
    this._limit = value;
  }
  public resetLimit() {
    this._limit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitInput() {
    return this._limit;
  }

  // models - computed: true, optional: true, required: false
  private _models = new GuardrailPolicyCapacityConfigLimitsModelsOutputReference(this, "models");
  public get models() {
    return this._models;
  }
  public putModels(value: GuardrailPolicyCapacityConfigLimitsModels) {
    this._models.internalValue = value;
  }
  public resetModels() {
    this._models.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelsInput() {
    return this._models.internalValue;
  }

  // unit - computed: true, optional: true, required: false
  private _unit?: string; 
  public get unit() {
    return this.getStringAttribute('unit');
  }
  public set unit(value: string) {
    this._unit = value;
  }
  public resetUnit() {
    this._unit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get unitInput() {
    return this._unit;
  }
}

export class GuardrailPolicyCapacityConfigLimitsList extends cdktf.ComplexList {
  public internalValue? : GuardrailPolicyCapacityConfigLimits[] | cdktf.IResolvable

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
  public get(index: number): GuardrailPolicyCapacityConfigLimitsOutputReference {
    return new GuardrailPolicyCapacityConfigLimitsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GuardrailPolicyCapacityConfigA {
  /**
  * Distinct dimensions defining each rate-limit bucket. Must include `member` or `api_key` and end with `model`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#bucket_by GuardrailPolicyCapacity#bucket_by}
  */
  readonly bucketBy: string[];
  /**
  * One or more per-minute token or request limits (up to 200 entries and 200 listed models total).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#limits GuardrailPolicyCapacity#limits}
  */
  readonly limits: GuardrailPolicyCapacityConfigLimits[] | cdktf.IResolvable;
}

export function guardrailPolicyCapacityConfigAToTerraform(struct?: GuardrailPolicyCapacityConfigA | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    bucket_by: cdktf.listMapper(cdktf.stringToTerraform, false)(struct!.bucketBy),
    limits: cdktf.listMapper(guardrailPolicyCapacityConfigLimitsToTerraform, false)(struct!.limits),
  }
}


export function guardrailPolicyCapacityConfigAToHclTerraform(struct?: GuardrailPolicyCapacityConfigA | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    bucket_by: {
      value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(struct!.bucketBy),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    limits: {
      value: cdktf.listMapperHcl(guardrailPolicyCapacityConfigLimitsToHclTerraform, false)(struct!.limits),
      isBlock: true,
      type: "list",
      storageClassType: "GuardrailPolicyCapacityConfigLimitsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyCapacityConfigAOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyCapacityConfigA | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketBy !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketBy = this._bucketBy;
    }
    if (this._limits?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.limits = this._limits?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyCapacityConfigA | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._bucketBy = undefined;
      this._limits.internalValue = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._bucketBy = value.bucketBy;
      this._limits.internalValue = value.limits;
    }
  }

  // bucket_by - computed: false, optional: false, required: true
  private _bucketBy?: string[]; 
  public get bucketBy() {
    return this.getListAttribute('bucket_by');
  }
  public set bucketBy(value: string[]) {
    this._bucketBy = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketByInput() {
    return this._bucketBy;
  }

  // limits - computed: false, optional: false, required: true
  private _limits = new GuardrailPolicyCapacityConfigLimitsList(this, "limits", false);
  public get limits() {
    return this._limits;
  }
  public putLimits(value: GuardrailPolicyCapacityConfigLimits[] | cdktf.IResolvable) {
    this._limits.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get limitsInput() {
    return this._limits.internalValue;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity openrouter_guardrail_policy_capacity}
*/
export class GuardrailPolicyCapacity extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_guardrail_policy_capacity";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a GuardrailPolicyCapacity resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the GuardrailPolicyCapacity to import
  * @param importFromId The id of the existing GuardrailPolicyCapacity that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the GuardrailPolicyCapacity to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_guardrail_policy_capacity", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_capacity openrouter_guardrail_policy_capacity} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options GuardrailPolicyCapacityConfig
  */
  public constructor(scope: Construct, id: string, config: GuardrailPolicyCapacityConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_guardrail_policy_capacity',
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
    this._apiKeyHashes = config.apiKeyHashes;
    this._config.internalValue = config.config;
    this._isWorkspaceDefault = config.isWorkspaceDefault;
    this._memberIds = config.memberIds;
    this._moveExistingAssignments = config.moveExistingAssignments;
    this._name = config.name;
    this._optedOutApiKeyHashes = config.optedOutApiKeyHashes;
    this._optedOutMemberIds = config.optedOutMemberIds;
    this._policyType = config.policyType;
    this._workspaceId = config.workspaceId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // api_key_hashes - computed: true, optional: true, required: false
  private _apiKeyHashes?: string[]; 
  public get apiKeyHashes() {
    return this.getListAttribute('api_key_hashes');
  }
  public set apiKeyHashes(value: string[]) {
    this._apiKeyHashes = value;
  }
  public resetApiKeyHashes() {
    this._apiKeyHashes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeyHashesInput() {
    return this._apiKeyHashes;
  }

  // config - computed: false, optional: false, required: true
  private _config = new GuardrailPolicyCapacityConfigAOutputReference(this, "config");
  public get config() {
    return this._config;
  }
  public putConfig(value: GuardrailPolicyCapacityConfigA) {
    this._config.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get configInput() {
    return this._config.internalValue;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // is_workspace_default - computed: true, optional: true, required: false
  private _isWorkspaceDefault?: boolean | cdktf.IResolvable; 
  public get isWorkspaceDefault() {
    return this.getBooleanAttribute('is_workspace_default');
  }
  public set isWorkspaceDefault(value: boolean | cdktf.IResolvable) {
    this._isWorkspaceDefault = value;
  }
  public resetIsWorkspaceDefault() {
    this._isWorkspaceDefault = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isWorkspaceDefaultInput() {
    return this._isWorkspaceDefault;
  }

  // member_ids - computed: true, optional: true, required: false
  private _memberIds?: string[]; 
  public get memberIds() {
    return this.getListAttribute('member_ids');
  }
  public set memberIds(value: string[]) {
    this._memberIds = value;
  }
  public resetMemberIds() {
    this._memberIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get memberIdsInput() {
    return this._memberIds;
  }

  // move_existing_assignments - computed: false, optional: true, required: false
  private _moveExistingAssignments?: boolean | cdktf.IResolvable; 
  public get moveExistingAssignments() {
    return this.getBooleanAttribute('move_existing_assignments');
  }
  public set moveExistingAssignments(value: boolean | cdktf.IResolvable) {
    this._moveExistingAssignments = value;
  }
  public resetMoveExistingAssignments() {
    this._moveExistingAssignments = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get moveExistingAssignmentsInput() {
    return this._moveExistingAssignments;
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

  // opted_out_api_key_hashes - computed: true, optional: true, required: false
  private _optedOutApiKeyHashes?: string[]; 
  public get optedOutApiKeyHashes() {
    return this.getListAttribute('opted_out_api_key_hashes');
  }
  public set optedOutApiKeyHashes(value: string[]) {
    this._optedOutApiKeyHashes = value;
  }
  public resetOptedOutApiKeyHashes() {
    this._optedOutApiKeyHashes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get optedOutApiKeyHashesInput() {
    return this._optedOutApiKeyHashes;
  }

  // opted_out_member_ids - computed: true, optional: true, required: false
  private _optedOutMemberIds?: string[]; 
  public get optedOutMemberIds() {
    return this.getListAttribute('opted_out_member_ids');
  }
  public set optedOutMemberIds(value: string[]) {
    this._optedOutMemberIds = value;
  }
  public resetOptedOutMemberIds() {
    this._optedOutMemberIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get optedOutMemberIdsInput() {
    return this._optedOutMemberIds;
  }

  // overridden_api_key_hashes - computed: true, optional: false, required: false
  public get overriddenApiKeyHashes() {
    return this.getListAttribute('overridden_api_key_hashes');
  }

  // overridden_member_ids - computed: true, optional: false, required: false
  public get overriddenMemberIds() {
    return this.getListAttribute('overridden_member_ids');
  }

  // policy_type - computed: false, optional: false, required: true
  private _policyType?: string; 
  public get policyType() {
    return this.getStringAttribute('policy_type');
  }
  public set policyType(value: string) {
    this._policyType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get policyTypeInput() {
    return this._policyType;
  }

  // reference - computed: true, optional: false, required: false
  public get reference() {
    return this.getStringAttribute('reference');
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // workspace_id - computed: false, optional: true, required: false
  private _workspaceId?: string; 
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }
  public set workspaceId(value: string) {
    this._workspaceId = value;
  }
  public resetWorkspaceId() {
    this._workspaceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceIdInput() {
    return this._workspaceId;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      api_key_hashes: cdktf.listMapper(cdktf.stringToTerraform, false)(this._apiKeyHashes),
      config: guardrailPolicyCapacityConfigAToTerraform(this._config.internalValue),
      is_workspace_default: cdktf.booleanToTerraform(this._isWorkspaceDefault),
      member_ids: cdktf.listMapper(cdktf.stringToTerraform, false)(this._memberIds),
      move_existing_assignments: cdktf.booleanToTerraform(this._moveExistingAssignments),
      name: cdktf.stringToTerraform(this._name),
      opted_out_api_key_hashes: cdktf.listMapper(cdktf.stringToTerraform, false)(this._optedOutApiKeyHashes),
      opted_out_member_ids: cdktf.listMapper(cdktf.stringToTerraform, false)(this._optedOutMemberIds),
      policy_type: cdktf.stringToTerraform(this._policyType),
      workspace_id: cdktf.stringToTerraform(this._workspaceId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      api_key_hashes: {
        value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(this._apiKeyHashes),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      config: {
        value: guardrailPolicyCapacityConfigAToHclTerraform(this._config.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "GuardrailPolicyCapacityConfigA",
      },
      is_workspace_default: {
        value: cdktf.booleanToHclTerraform(this._isWorkspaceDefault),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      member_ids: {
        value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(this._memberIds),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      move_existing_assignments: {
        value: cdktf.booleanToHclTerraform(this._moveExistingAssignments),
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
      opted_out_api_key_hashes: {
        value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(this._optedOutApiKeyHashes),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      opted_out_member_ids: {
        value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(this._optedOutMemberIds),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      policy_type: {
        value: cdktf.stringToHclTerraform(this._policyType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      workspace_id: {
        value: cdktf.stringToHclTerraform(this._workspaceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
