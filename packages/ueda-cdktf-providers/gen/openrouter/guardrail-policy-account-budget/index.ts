// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface GuardrailPolicyAccountBudgetConfig extends cdktf.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#config GuardrailPolicyAccountBudget#config}
  */
  readonly config: GuardrailPolicyAccountBudgetConfigA;
  /**
  * Cover every workspace in the account except `opted_out_workspace_ids`. Set it to `false` to unset that status. Only one policy of a type can be the account default: declaring it on a second policy of the same type unsets it on the first and clears its coverage, so two policies that both declare it change on every run. Destroying a policy that holds this status is refused: the route deletes the account default with no complaint and cannot restore it, so a destroy fails and names the two ways forward.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#is_default GuardrailPolicyAccountBudget#is_default}
  */
  readonly isDefault?: boolean | cdktf.IResolvable;
  /**
  * Policy name
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#name GuardrailPolicyAccountBudget#name}
  */
  readonly name: string;
  /**
  * Workspaces left out of a default policy. Only the account default accepts these, and the API answers a policy that is not the default with 400 when it carries them, so flipping `is_default` off drops them: these require an effective `is_default = true`, and a write that carries them while the flag is false or unset is refused.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#opted_out_workspace_ids GuardrailPolicyAccountBudget#opted_out_workspace_ids}
  */
  readonly optedOutWorkspaceIds?: string[];
  /**
  * Workspaces a policy covers when it is not the default. For the account default this attribute reads back the workspaces currently resolving to it, which is more than what was configured, and the provider does not send it while `is_default` is true.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#workspace_ids GuardrailPolicyAccountBudget#workspace_ids}
  */
  readonly workspaceIds?: string[];
}
export interface GuardrailPolicyAccountBudgetConfigA {
  /**
  * Whether BYOK (bring-your-own-key) inference spend counts toward this guardrail's limit_usd, in addition to OpenRouter credit spend.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#include_byok_in_budgets GuardrailPolicyAccountBudget#include_byok_in_budgets}
  */
  readonly includeByokInBudgets: boolean | cdktf.IResolvable;
  /**
  * Spending limit in USD. Must be provided together with `reset_interval`: a request that sets only one of the two is rejected with a 400.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#limit_usd GuardrailPolicyAccountBudget#limit_usd}
  */
  readonly limitUsd?: number;
  /**
  * Interval at which the limit resets (daily, weekly, monthly). must be one of ["daily", "weekly", "monthly"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#reset_interval GuardrailPolicyAccountBudget#reset_interval}
  */
  readonly resetInterval?: string;
}

export function guardrailPolicyAccountBudgetConfigAToTerraform(struct?: GuardrailPolicyAccountBudgetConfigA | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    include_byok_in_budgets: cdktf.booleanToTerraform(struct!.includeByokInBudgets),
    limit_usd: cdktf.numberToTerraform(struct!.limitUsd),
    reset_interval: cdktf.stringToTerraform(struct!.resetInterval),
  }
}


export function guardrailPolicyAccountBudgetConfigAToHclTerraform(struct?: GuardrailPolicyAccountBudgetConfigA | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    include_byok_in_budgets: {
      value: cdktf.booleanToHclTerraform(struct!.includeByokInBudgets),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    limit_usd: {
      value: cdktf.numberToHclTerraform(struct!.limitUsd),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    reset_interval: {
      value: cdktf.stringToHclTerraform(struct!.resetInterval),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountBudgetConfigAOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountBudgetConfigA | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._includeByokInBudgets !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeByokInBudgets = this._includeByokInBudgets;
    }
    if (this._limitUsd !== undefined) {
      hasAnyValues = true;
      internalValueResult.limitUsd = this._limitUsd;
    }
    if (this._resetInterval !== undefined) {
      hasAnyValues = true;
      internalValueResult.resetInterval = this._resetInterval;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountBudgetConfigA | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._includeByokInBudgets = undefined;
      this._limitUsd = undefined;
      this._resetInterval = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._includeByokInBudgets = value.includeByokInBudgets;
      this._limitUsd = value.limitUsd;
      this._resetInterval = value.resetInterval;
    }
  }

  // include_byok_in_budgets - computed: false, optional: false, required: true
  private _includeByokInBudgets?: boolean | cdktf.IResolvable; 
  public get includeByokInBudgets() {
    return this.getBooleanAttribute('include_byok_in_budgets');
  }
  public set includeByokInBudgets(value: boolean | cdktf.IResolvable) {
    this._includeByokInBudgets = value;
  }
  // Temporarily expose input value. Use with caution.
  public get includeByokInBudgetsInput() {
    return this._includeByokInBudgets;
  }

  // limit_usd - computed: false, optional: true, required: false
  private _limitUsd?: number; 
  public get limitUsd() {
    return this.getNumberAttribute('limit_usd');
  }
  public set limitUsd(value: number) {
    this._limitUsd = value;
  }
  public resetLimitUsd() {
    this._limitUsd = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitUsdInput() {
    return this._limitUsd;
  }

  // reset_interval - computed: false, optional: true, required: false
  private _resetInterval?: string; 
  public get resetInterval() {
    return this.getStringAttribute('reset_interval');
  }
  public set resetInterval(value: string) {
    this._resetInterval = value;
  }
  public resetResetInterval() {
    this._resetInterval = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get resetIntervalInput() {
    return this._resetInterval;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget openrouter_guardrail_policy_account_budget}
*/
export class GuardrailPolicyAccountBudget extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_guardrail_policy_account_budget";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a GuardrailPolicyAccountBudget resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the GuardrailPolicyAccountBudget to import
  * @param importFromId The id of the existing GuardrailPolicyAccountBudget that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the GuardrailPolicyAccountBudget to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_guardrail_policy_account_budget", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_account_budget openrouter_guardrail_policy_account_budget} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options GuardrailPolicyAccountBudgetConfig
  */
  public constructor(scope: Construct, id: string, config: GuardrailPolicyAccountBudgetConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_guardrail_policy_account_budget',
      terraformGeneratorMetadata: {
        providerName: 'openrouter',
        providerVersion: '0.3.418'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._config.internalValue = config.config;
    this._isDefault = config.isDefault;
    this._name = config.name;
    this._optedOutWorkspaceIds = config.optedOutWorkspaceIds;
    this._workspaceIds = config.workspaceIds;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // config - computed: false, optional: false, required: true
  private _config = new GuardrailPolicyAccountBudgetConfigAOutputReference(this, "config");
  public get config() {
    return this._config;
  }
  public putConfig(value: GuardrailPolicyAccountBudgetConfigA) {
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

  // is_default - computed: true, optional: true, required: false
  private _isDefault?: boolean | cdktf.IResolvable; 
  public get isDefault() {
    return this.getBooleanAttribute('is_default');
  }
  public set isDefault(value: boolean | cdktf.IResolvable) {
    this._isDefault = value;
  }
  public resetIsDefault() {
    this._isDefault = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isDefaultInput() {
    return this._isDefault;
  }

  // is_synced - computed: true, optional: false, required: false
  public get isSynced() {
    return this.getBooleanAttribute('is_synced');
  }

  // is_workspace_default_synced - computed: true, optional: false, required: false
  public get isWorkspaceDefaultSynced() {
    return this.getBooleanAttribute('is_workspace_default_synced');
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

  // opted_out_workspace_ids - computed: true, optional: true, required: false
  private _optedOutWorkspaceIds?: string[]; 
  public get optedOutWorkspaceIds() {
    return this.getListAttribute('opted_out_workspace_ids');
  }
  public set optedOutWorkspaceIds(value: string[]) {
    this._optedOutWorkspaceIds = value;
  }
  public resetOptedOutWorkspaceIds() {
    this._optedOutWorkspaceIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get optedOutWorkspaceIdsInput() {
    return this._optedOutWorkspaceIds;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // workspace_ids - computed: true, optional: true, required: false
  private _workspaceIds?: string[]; 
  public get workspaceIds() {
    return this.getListAttribute('workspace_ids');
  }
  public set workspaceIds(value: string[]) {
    this._workspaceIds = value;
  }
  public resetWorkspaceIds() {
    this._workspaceIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceIdsInput() {
    return this._workspaceIds;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      config: guardrailPolicyAccountBudgetConfigAToTerraform(this._config.internalValue),
      is_default: cdktf.booleanToTerraform(this._isDefault),
      name: cdktf.stringToTerraform(this._name),
      opted_out_workspace_ids: cdktf.listMapper(cdktf.stringToTerraform, false)(this._optedOutWorkspaceIds),
      workspace_ids: cdktf.listMapper(cdktf.stringToTerraform, false)(this._workspaceIds),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      config: {
        value: guardrailPolicyAccountBudgetConfigAToHclTerraform(this._config.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "GuardrailPolicyAccountBudgetConfigA",
      },
      is_default: {
        value: cdktf.booleanToHclTerraform(this._isDefault),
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
      opted_out_workspace_ids: {
        value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(this._optedOutWorkspaceIds),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      workspace_ids: {
        value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(this._workspaceIds),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
