// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface GuardrailPolicyAccountModerationConfig extends cdktf.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#config GuardrailPolicyAccountModeration#config}
  */
  readonly config: GuardrailPolicyAccountModerationConfigA;
  /**
  * Cover every workspace in the account except `opted_out_workspace_ids`. Set it to `false` to unset that status. Only one policy of a type can be the account default: declaring it on a second policy of the same type unsets it on the first and clears its coverage, so two policies that both declare it change on every run. Destroying a policy that holds this status is refused: the route deletes the account default with no complaint and cannot restore it, so a destroy fails and names the two ways forward.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#is_default GuardrailPolicyAccountModeration#is_default}
  */
  readonly isDefault?: boolean | cdktf.IResolvable;
  /**
  * Policy name
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#name GuardrailPolicyAccountModeration#name}
  */
  readonly name: string;
  /**
  * Workspaces left out of a default policy. Only the account default accepts these, and the API answers a policy that is not the default with 400 when it carries them, so flipping `is_default` off drops them: these require an effective `is_default = true`, and a write that carries them while the flag is false or unset is refused.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#opted_out_workspace_ids GuardrailPolicyAccountModeration#opted_out_workspace_ids}
  */
  readonly optedOutWorkspaceIds?: string[];
  /**
  * Workspaces a policy covers when it is not the default. For the account default this attribute reads back the workspaces currently resolving to it, which is more than what was configured, and the provider does not send it while `is_default` is true.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#workspace_ids GuardrailPolicyAccountModeration#workspace_ids}
  */
  readonly workspaceIds?: string[];
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule {
  /**
  * Stable id, unique within its source; reported as the deciding rule when it fires. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#id GuardrailPolicyAccountModeration#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * What the rule matches, written for the classifier. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#instructions GuardrailPolicyAccountModeration#instructions}
  */
  readonly instructions?: string;
  /**
  * Display name shown in verdict explanations; defaults to the id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#name GuardrailPolicyAccountModeration#name}
  */
  readonly name?: string;
  /**
  * Probability at or above which the rule counts as matched. Defaults to 0.6 for hard-deny and soft-deny rules and 0.7 for allow rules (an exception needs stronger evidence to clear a matched soft deny).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#threshold GuardrailPolicyAccountModeration#threshold}
  */
  readonly threshold?: number;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRuleToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    id: cdktf.stringToTerraform(struct!.id),
    instructions: cdktf.stringToTerraform(struct!.instructions),
    name: cdktf.stringToTerraform(struct!.name),
    threshold: cdktf.numberToTerraform(struct!.threshold),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRuleToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    id: {
      value: cdktf.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    instructions: {
      value: cdktf.stringToHclTerraform(struct!.instructions),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktf.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    threshold: {
      value: cdktf.numberToHclTerraform(struct!.threshold),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRuleOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._instructions !== undefined) {
      hasAnyValues = true;
      internalValueResult.instructions = this._instructions;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._threshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.threshold = this._threshold;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
      this._instructions = undefined;
      this._name = undefined;
      this._threshold = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
      this._instructions = value.instructions;
      this._name = value.name;
      this._threshold = value.threshold;
    }
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // instructions - computed: true, optional: true, required: false
  private _instructions?: string; 
  public get instructions() {
    return this.getStringAttribute('instructions');
  }
  public set instructions(value: string) {
    this._instructions = value;
  }
  public resetInstructions() {
    this._instructions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get instructionsInput() {
    return this._instructions;
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // threshold - computed: true, optional: true, required: false
  private _threshold?: number; 
  public get threshold() {
    return this.getNumberAttribute('threshold');
  }
  public set threshold(value: number) {
    this._threshold = value;
  }
  public resetThreshold() {
    this._threshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get thresholdInput() {
    return this._threshold;
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#armor_rule GuardrailPolicyAccountModeration#armor_rule}
  */
  readonly armorRule?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#str GuardrailPolicyAccountModeration#str}
  */
  readonly str?: string;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    armor_rule: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRuleToTerraform(struct!.armorRule),
    str: cdktf.stringToTerraform(struct!.str),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    armor_rule: {
      value: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRuleToHclTerraform(struct!.armorRule),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule",
    },
    str: {
      value: cdktf.stringToHclTerraform(struct!.str),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._armorRule?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.armorRule = this._armorRule?.internalValue;
    }
    if (this._str !== undefined) {
      hasAnyValues = true;
      internalValueResult.str = this._str;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._armorRule.internalValue = undefined;
      this._str = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._armorRule.internalValue = value.armorRule;
      this._str = value.str;
    }
  }

  // armor_rule - computed: true, optional: true, required: false
  private _armorRule = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRuleOutputReference(this, "armor_rule");
  public get armorRule() {
    return this._armorRule;
  }
  public putArmorRule(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowArmorRule) {
    this._armorRule.internalValue = value;
  }
  public resetArmorRule() {
    this._armorRule.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get armorRuleInput() {
    return this._armorRule.internalValue;
  }

  // str - computed: true, optional: true, required: false
  private _str?: string; 
  public get str() {
    return this.getStringAttribute('str');
  }
  public set str(value: string) {
    this._str = value;
  }
  public resetStr() {
    this._str = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get strInput() {
    return this._str;
  }
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowList extends cdktf.ComplexList {
  public internalValue? : GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow[] | cdktf.IResolvable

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
  public get(index: number): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowOutputReference {
    return new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry {
  /**
  * Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#name GuardrailPolicyAccountModeration#name}
  */
  readonly name?: string;
  /**
  * Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#value GuardrailPolicyAccountModeration#value}
  */
  readonly value?: string;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntryToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    name: cdktf.stringToTerraform(struct!.name),
    value: cdktf.stringToTerraform(struct!.value),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntryToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    name: {
      value: cdktf.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktf.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntryOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._value = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._value = value.value;
    }
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // value - computed: true, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#armor_environment_entry GuardrailPolicyAccountModeration#armor_environment_entry}
  */
  readonly armorEnvironmentEntry?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#str GuardrailPolicyAccountModeration#str}
  */
  readonly str?: string;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    armor_environment_entry: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntryToTerraform(struct!.armorEnvironmentEntry),
    str: cdktf.stringToTerraform(struct!.str),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    armor_environment_entry: {
      value: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntryToHclTerraform(struct!.armorEnvironmentEntry),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry",
    },
    str: {
      value: cdktf.stringToHclTerraform(struct!.str),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._armorEnvironmentEntry?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.armorEnvironmentEntry = this._armorEnvironmentEntry?.internalValue;
    }
    if (this._str !== undefined) {
      hasAnyValues = true;
      internalValueResult.str = this._str;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._armorEnvironmentEntry.internalValue = undefined;
      this._str = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._armorEnvironmentEntry.internalValue = value.armorEnvironmentEntry;
      this._str = value.str;
    }
  }

  // armor_environment_entry - computed: true, optional: true, required: false
  private _armorEnvironmentEntry = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntryOutputReference(this, "armor_environment_entry");
  public get armorEnvironmentEntry() {
    return this._armorEnvironmentEntry;
  }
  public putArmorEnvironmentEntry(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentArmorEnvironmentEntry) {
    this._armorEnvironmentEntry.internalValue = value;
  }
  public resetArmorEnvironmentEntry() {
    this._armorEnvironmentEntry.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get armorEnvironmentEntryInput() {
    return this._armorEnvironmentEntry.internalValue;
  }

  // str - computed: true, optional: true, required: false
  private _str?: string; 
  public get str() {
    return this.getStringAttribute('str');
  }
  public set str(value: string) {
    this._str = value;
  }
  public resetStr() {
    this._str = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get strInput() {
    return this._str;
  }
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentList extends cdktf.ComplexList {
  public internalValue? : GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment[] | cdktf.IResolvable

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
  public get(index: number): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentOutputReference {
    return new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule {
  /**
  * Stable id, unique within its source; reported as the deciding rule when it fires. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#id GuardrailPolicyAccountModeration#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * What the rule matches, written for the classifier. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#instructions GuardrailPolicyAccountModeration#instructions}
  */
  readonly instructions?: string;
  /**
  * Display name shown in verdict explanations; defaults to the id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#name GuardrailPolicyAccountModeration#name}
  */
  readonly name?: string;
  /**
  * Probability at or above which the rule counts as matched. Defaults to 0.6 for hard-deny and soft-deny rules and 0.7 for allow rules (an exception needs stronger evidence to clear a matched soft deny).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#threshold GuardrailPolicyAccountModeration#threshold}
  */
  readonly threshold?: number;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRuleToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    id: cdktf.stringToTerraform(struct!.id),
    instructions: cdktf.stringToTerraform(struct!.instructions),
    name: cdktf.stringToTerraform(struct!.name),
    threshold: cdktf.numberToTerraform(struct!.threshold),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRuleToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    id: {
      value: cdktf.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    instructions: {
      value: cdktf.stringToHclTerraform(struct!.instructions),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktf.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    threshold: {
      value: cdktf.numberToHclTerraform(struct!.threshold),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRuleOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._instructions !== undefined) {
      hasAnyValues = true;
      internalValueResult.instructions = this._instructions;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._threshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.threshold = this._threshold;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
      this._instructions = undefined;
      this._name = undefined;
      this._threshold = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
      this._instructions = value.instructions;
      this._name = value.name;
      this._threshold = value.threshold;
    }
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // instructions - computed: true, optional: true, required: false
  private _instructions?: string; 
  public get instructions() {
    return this.getStringAttribute('instructions');
  }
  public set instructions(value: string) {
    this._instructions = value;
  }
  public resetInstructions() {
    this._instructions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get instructionsInput() {
    return this._instructions;
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // threshold - computed: true, optional: true, required: false
  private _threshold?: number; 
  public get threshold() {
    return this.getNumberAttribute('threshold');
  }
  public set threshold(value: number) {
    this._threshold = value;
  }
  public resetThreshold() {
    this._threshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get thresholdInput() {
    return this._threshold;
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#armor_rule GuardrailPolicyAccountModeration#armor_rule}
  */
  readonly armorRule?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#str GuardrailPolicyAccountModeration#str}
  */
  readonly str?: string;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    armor_rule: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRuleToTerraform(struct!.armorRule),
    str: cdktf.stringToTerraform(struct!.str),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    armor_rule: {
      value: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRuleToHclTerraform(struct!.armorRule),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule",
    },
    str: {
      value: cdktf.stringToHclTerraform(struct!.str),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._armorRule?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.armorRule = this._armorRule?.internalValue;
    }
    if (this._str !== undefined) {
      hasAnyValues = true;
      internalValueResult.str = this._str;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._armorRule.internalValue = undefined;
      this._str = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._armorRule.internalValue = value.armorRule;
      this._str = value.str;
    }
  }

  // armor_rule - computed: true, optional: true, required: false
  private _armorRule = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRuleOutputReference(this, "armor_rule");
  public get armorRule() {
    return this._armorRule;
  }
  public putArmorRule(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyArmorRule) {
    this._armorRule.internalValue = value;
  }
  public resetArmorRule() {
    this._armorRule.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get armorRuleInput() {
    return this._armorRule.internalValue;
  }

  // str - computed: true, optional: true, required: false
  private _str?: string; 
  public get str() {
    return this.getStringAttribute('str');
  }
  public set str(value: string) {
    this._str = value;
  }
  public resetStr() {
    this._str = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get strInput() {
    return this._str;
  }
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyList extends cdktf.ComplexList {
  public internalValue? : GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny[] | cdktf.IResolvable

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
  public get(index: number): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyOutputReference {
    return new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule {
  /**
  * Stable id, unique within its source; reported as the deciding rule when it fires. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#id GuardrailPolicyAccountModeration#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * What the rule matches, written for the classifier. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#instructions GuardrailPolicyAccountModeration#instructions}
  */
  readonly instructions?: string;
  /**
  * Display name shown in verdict explanations; defaults to the id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#name GuardrailPolicyAccountModeration#name}
  */
  readonly name?: string;
  /**
  * Probability at or above which the rule counts as matched. Defaults to 0.6 for hard-deny and soft-deny rules and 0.7 for allow rules (an exception needs stronger evidence to clear a matched soft deny).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#threshold GuardrailPolicyAccountModeration#threshold}
  */
  readonly threshold?: number;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRuleToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    id: cdktf.stringToTerraform(struct!.id),
    instructions: cdktf.stringToTerraform(struct!.instructions),
    name: cdktf.stringToTerraform(struct!.name),
    threshold: cdktf.numberToTerraform(struct!.threshold),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRuleToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    id: {
      value: cdktf.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    instructions: {
      value: cdktf.stringToHclTerraform(struct!.instructions),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktf.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    threshold: {
      value: cdktf.numberToHclTerraform(struct!.threshold),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRuleOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._instructions !== undefined) {
      hasAnyValues = true;
      internalValueResult.instructions = this._instructions;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._threshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.threshold = this._threshold;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
      this._instructions = undefined;
      this._name = undefined;
      this._threshold = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
      this._instructions = value.instructions;
      this._name = value.name;
      this._threshold = value.threshold;
    }
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // instructions - computed: true, optional: true, required: false
  private _instructions?: string; 
  public get instructions() {
    return this.getStringAttribute('instructions');
  }
  public set instructions(value: string) {
    this._instructions = value;
  }
  public resetInstructions() {
    this._instructions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get instructionsInput() {
    return this._instructions;
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // threshold - computed: true, optional: true, required: false
  private _threshold?: number; 
  public get threshold() {
    return this.getNumberAttribute('threshold');
  }
  public set threshold(value: number) {
    this._threshold = value;
  }
  public resetThreshold() {
    this._threshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get thresholdInput() {
    return this._threshold;
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#armor_rule GuardrailPolicyAccountModeration#armor_rule}
  */
  readonly armorRule?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#str GuardrailPolicyAccountModeration#str}
  */
  readonly str?: string;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    armor_rule: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRuleToTerraform(struct!.armorRule),
    str: cdktf.stringToTerraform(struct!.str),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    armor_rule: {
      value: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRuleToHclTerraform(struct!.armorRule),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule",
    },
    str: {
      value: cdktf.stringToHclTerraform(struct!.str),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._armorRule?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.armorRule = this._armorRule?.internalValue;
    }
    if (this._str !== undefined) {
      hasAnyValues = true;
      internalValueResult.str = this._str;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._armorRule.internalValue = undefined;
      this._str = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._armorRule.internalValue = value.armorRule;
      this._str = value.str;
    }
  }

  // armor_rule - computed: true, optional: true, required: false
  private _armorRule = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRuleOutputReference(this, "armor_rule");
  public get armorRule() {
    return this._armorRule;
  }
  public putArmorRule(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyArmorRule) {
    this._armorRule.internalValue = value;
  }
  public resetArmorRule() {
    this._armorRule.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get armorRuleInput() {
    return this._armorRule.internalValue;
  }

  // str - computed: true, optional: true, required: false
  private _str?: string; 
  public get str() {
    return this.getStringAttribute('str');
  }
  public set str(value: string) {
    this._str = value;
  }
  public resetStr() {
    this._str = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get strInput() {
    return this._str;
  }
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyList extends cdktf.ComplexList {
  public internalValue? : GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny[] | cdktf.IResolvable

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
  public get(index: number): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyOutputReference {
    return new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#allow GuardrailPolicyAccountModeration#allow}
  */
  readonly allow?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow[] | cdktf.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#environment GuardrailPolicyAccountModeration#environment}
  */
  readonly environment?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment[] | cdktf.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#hard_deny GuardrailPolicyAccountModeration#hard_deny}
  */
  readonly hardDeny?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny[] | cdktf.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#soft_deny GuardrailPolicyAccountModeration#soft_deny}
  */
  readonly softDeny?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny[] | cdktf.IResolvable;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    allow: cdktf.listMapper(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowToTerraform, false)(struct!.allow),
    environment: cdktf.listMapper(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentToTerraform, false)(struct!.environment),
    hard_deny: cdktf.listMapper(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyToTerraform, false)(struct!.hardDeny),
    soft_deny: cdktf.listMapper(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyToTerraform, false)(struct!.softDeny),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    allow: {
      value: cdktf.listMapperHcl(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowToHclTerraform, false)(struct!.allow),
      isBlock: true,
      type: "list",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowList",
    },
    environment: {
      value: cdktf.listMapperHcl(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentToHclTerraform, false)(struct!.environment),
      isBlock: true,
      type: "list",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentList",
    },
    hard_deny: {
      value: cdktf.listMapperHcl(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyToHclTerraform, false)(struct!.hardDeny),
      isBlock: true,
      type: "list",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyList",
    },
    soft_deny: {
      value: cdktf.listMapperHcl(guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyToHclTerraform, false)(struct!.softDeny),
      isBlock: true,
      type: "list",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allow?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.allow = this._allow?.internalValue;
    }
    if (this._environment?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.environment = this._environment?.internalValue;
    }
    if (this._hardDeny?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.hardDeny = this._hardDeny?.internalValue;
    }
    if (this._softDeny?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.softDeny = this._softDeny?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allow.internalValue = undefined;
      this._environment.internalValue = undefined;
      this._hardDeny.internalValue = undefined;
      this._softDeny.internalValue = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allow.internalValue = value.allow;
      this._environment.internalValue = value.environment;
      this._hardDeny.internalValue = value.hardDeny;
      this._softDeny.internalValue = value.softDeny;
    }
  }

  // allow - computed: true, optional: true, required: false
  private _allow = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllowList(this, "allow", false);
  public get allow() {
    return this._allow;
  }
  public putAllow(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeAllow[] | cdktf.IResolvable) {
    this._allow.internalValue = value;
  }
  public resetAllow() {
    this._allow.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowInput() {
    return this._allow.internalValue;
  }

  // environment - computed: true, optional: true, required: false
  private _environment = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironmentList(this, "environment", false);
  public get environment() {
    return this._environment;
  }
  public putEnvironment(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeEnvironment[] | cdktf.IResolvable) {
    this._environment.internalValue = value;
  }
  public resetEnvironment() {
    this._environment.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentInput() {
    return this._environment.internalValue;
  }

  // hard_deny - computed: true, optional: true, required: false
  private _hardDeny = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDenyList(this, "hard_deny", false);
  public get hardDeny() {
    return this._hardDeny;
  }
  public putHardDeny(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeHardDeny[] | cdktf.IResolvable) {
    this._hardDeny.internalValue = value;
  }
  public resetHardDeny() {
    this._hardDeny.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hardDenyInput() {
    return this._hardDeny.internalValue;
  }

  // soft_deny - computed: true, optional: true, required: false
  private _softDeny = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDenyList(this, "soft_deny", false);
  public get softDeny() {
    return this._softDeny;
  }
  public putSoftDeny(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeSoftDeny[] | cdktf.IResolvable) {
    this._softDeny.internalValue = value;
  }
  public resetSoftDeny() {
    this._softDeny.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get softDenyInput() {
    return this._softDeny.internalValue;
  }
}
export interface GuardrailPolicyAccountModerationConfigArmorClassifierContext {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#additional_properties GuardrailPolicyAccountModeration#additional_properties}
  */
  readonly additionalProperties?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#auto_mode GuardrailPolicyAccountModeration#auto_mode}
  */
  readonly autoMode?: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode;
  /**
  * Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#v GuardrailPolicyAccountModeration#v}
  */
  readonly v?: number;
}

export function guardrailPolicyAccountModerationConfigArmorClassifierContextToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContext | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    additional_properties: cdktf.hashMapper(cdktf.stringToTerraform)(struct!.additionalProperties),
    auto_mode: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeToTerraform(struct!.autoMode),
    v: cdktf.numberToTerraform(struct!.v),
  }
}


export function guardrailPolicyAccountModerationConfigArmorClassifierContextToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmorClassifierContext | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    additional_properties: {
      value: cdktf.hashMapperHcl(cdktf.stringToHclTerraform)(struct!.additionalProperties),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    auto_mode: {
      value: guardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeToHclTerraform(struct!.autoMode),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode",
    },
    v: {
      value: cdktf.numberToHclTerraform(struct!.v),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorClassifierContextOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmorClassifierContext | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._additionalProperties !== undefined) {
      hasAnyValues = true;
      internalValueResult.additionalProperties = this._additionalProperties;
    }
    if (this._autoMode?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.autoMode = this._autoMode?.internalValue;
    }
    if (this._v !== undefined) {
      hasAnyValues = true;
      internalValueResult.v = this._v;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmorClassifierContext | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._additionalProperties = undefined;
      this._autoMode.internalValue = undefined;
      this._v = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._additionalProperties = value.additionalProperties;
      this._autoMode.internalValue = value.autoMode;
      this._v = value.v;
    }
  }

  // additional_properties - computed: true, optional: true, required: false
  private _additionalProperties?: { [key: string]: string }; 
  public get additionalProperties() {
    return this.getStringMapAttribute('additional_properties');
  }
  public set additionalProperties(value: { [key: string]: string }) {
    this._additionalProperties = value;
  }
  public resetAdditionalProperties() {
    this._additionalProperties = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get additionalPropertiesInput() {
    return this._additionalProperties;
  }

  // auto_mode - computed: true, optional: true, required: false
  private _autoMode = new GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoModeOutputReference(this, "auto_mode");
  public get autoMode() {
    return this._autoMode;
  }
  public putAutoMode(value: GuardrailPolicyAccountModerationConfigArmorClassifierContextAutoMode) {
    this._autoMode.internalValue = value;
  }
  public resetAutoMode() {
    this._autoMode.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoModeInput() {
    return this._autoMode.internalValue;
  }

  // v - computed: true, optional: true, required: false
  private _v?: number; 
  public get v() {
    return this.getNumberAttribute('v');
  }
  public set v(value: number) {
    this._v = value;
  }
  public resetV() {
    this._v = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get vInput() {
    return this._v;
  }
}
export interface GuardrailPolicyAccountModerationConfigArmor {
  /**
  * The Armor context: Claude Code's `classifier_context` (v1), with `auto_mode.{hard_deny,soft_deny,allow}` rules as strings or `{ id, instructions, threshold? }` objects and `auto_mode.environment` entries as `"Name: value"` strings or `{ name, value }` objects. `threshold` applies when Armor evaluates; when the provider evaluates natively (Anthropic dangerous-tool-use beta) rules are judged at the provider's own boundary.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#classifier_context GuardrailPolicyAccountModeration#classifier_context}
  */
  readonly classifierContext?: GuardrailPolicyAccountModerationConfigArmorClassifierContext;
  /**
  * `enforce` withholds blocked calls; `audit` evaluates and reports the same verdicts without withholding any calls, regardless of `on_error`. Default `enforce`. must be one of ["enforce", "audit"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#mode GuardrailPolicyAccountModeration#mode}
  */
  readonly mode?: string;
  /**
  * When the classifier cannot answer (timeout, upstream error, context too long) the call is reported `unavailable`; `block` rejects it and `log` releases it. Default `block`. must be one of ["log", "block"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#on_error GuardrailPolicyAccountModeration#on_error}
  */
  readonly onError?: string;
  /**
  * Prepend Claude Code's built-in auto-mode rule set (1 hard-deny, 72 soft-deny, 17 allow, 21 environment slots) ahead of every configured rule. Defaults to true on the Anthropic Messages API and false elsewhere.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#use_cc_style_default_rules GuardrailPolicyAccountModeration#use_cc_style_default_rules}
  */
  readonly useCcStyleDefaultRules?: boolean | cdktf.IResolvable;
}

export function guardrailPolicyAccountModerationConfigArmorToTerraform(struct?: GuardrailPolicyAccountModerationConfigArmor | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    classifier_context: guardrailPolicyAccountModerationConfigArmorClassifierContextToTerraform(struct!.classifierContext),
    mode: cdktf.stringToTerraform(struct!.mode),
    on_error: cdktf.stringToTerraform(struct!.onError),
    use_cc_style_default_rules: cdktf.booleanToTerraform(struct!.useCcStyleDefaultRules),
  }
}


export function guardrailPolicyAccountModerationConfigArmorToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigArmor | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    classifier_context: {
      value: guardrailPolicyAccountModerationConfigArmorClassifierContextToHclTerraform(struct!.classifierContext),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmorClassifierContext",
    },
    mode: {
      value: cdktf.stringToHclTerraform(struct!.mode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    on_error: {
      value: cdktf.stringToHclTerraform(struct!.onError),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    use_cc_style_default_rules: {
      value: cdktf.booleanToHclTerraform(struct!.useCcStyleDefaultRules),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigArmorOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigArmor | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._classifierContext?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.classifierContext = this._classifierContext?.internalValue;
    }
    if (this._mode !== undefined) {
      hasAnyValues = true;
      internalValueResult.mode = this._mode;
    }
    if (this._onError !== undefined) {
      hasAnyValues = true;
      internalValueResult.onError = this._onError;
    }
    if (this._useCcStyleDefaultRules !== undefined) {
      hasAnyValues = true;
      internalValueResult.useCcStyleDefaultRules = this._useCcStyleDefaultRules;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigArmor | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._classifierContext.internalValue = undefined;
      this._mode = undefined;
      this._onError = undefined;
      this._useCcStyleDefaultRules = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._classifierContext.internalValue = value.classifierContext;
      this._mode = value.mode;
      this._onError = value.onError;
      this._useCcStyleDefaultRules = value.useCcStyleDefaultRules;
    }
  }

  // classifier_context - computed: true, optional: true, required: false
  private _classifierContext = new GuardrailPolicyAccountModerationConfigArmorClassifierContextOutputReference(this, "classifier_context");
  public get classifierContext() {
    return this._classifierContext;
  }
  public putClassifierContext(value: GuardrailPolicyAccountModerationConfigArmorClassifierContext) {
    this._classifierContext.internalValue = value;
  }
  public resetClassifierContext() {
    this._classifierContext.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get classifierContextInput() {
    return this._classifierContext.internalValue;
  }

  // mode - computed: true, optional: true, required: false
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
  }
  public resetMode() {
    this._mode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modeInput() {
    return this._mode;
  }

  // on_error - computed: true, optional: true, required: false
  private _onError?: string; 
  public get onError() {
    return this.getStringAttribute('on_error');
  }
  public set onError(value: string) {
    this._onError = value;
  }
  public resetOnError() {
    this._onError = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get onErrorInput() {
    return this._onError;
  }

  // use_cc_style_default_rules - computed: true, optional: true, required: false
  private _useCcStyleDefaultRules?: boolean | cdktf.IResolvable; 
  public get useCcStyleDefaultRules() {
    return this.getBooleanAttribute('use_cc_style_default_rules');
  }
  public set useCcStyleDefaultRules(value: boolean | cdktf.IResolvable) {
    this._useCcStyleDefaultRules = value;
  }
  public resetUseCcStyleDefaultRules() {
    this._useCcStyleDefaultRules = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get useCcStyleDefaultRulesInput() {
    return this._useCcStyleDefaultRules;
  }
}
export interface GuardrailPolicyAccountModerationConfigContentFilterBuiltins {
  /**
  * Not Null; must be one of ["redact", "block", "flag"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#action GuardrailPolicyAccountModeration#action}
  */
  readonly action?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#label GuardrailPolicyAccountModeration#label}
  */
  readonly label?: string;
  /**
  * must be one of ["user_only", "all_messages"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#scan_scope GuardrailPolicyAccountModeration#scan_scope}
  */
  readonly scanScope?: string;
  /**
  * Not Null; must be one of ["email", "phone", "ssn", "credit-card", "ip-address", "secrets", "person-name", "address", "regex-prompt-injection"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#slug GuardrailPolicyAccountModeration#slug}
  */
  readonly slug?: string;
}

export function guardrailPolicyAccountModerationConfigContentFilterBuiltinsToTerraform(struct?: GuardrailPolicyAccountModerationConfigContentFilterBuiltins | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    action: cdktf.stringToTerraform(struct!.action),
    label: cdktf.stringToTerraform(struct!.label),
    scan_scope: cdktf.stringToTerraform(struct!.scanScope),
    slug: cdktf.stringToTerraform(struct!.slug),
  }
}


export function guardrailPolicyAccountModerationConfigContentFilterBuiltinsToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigContentFilterBuiltins | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    action: {
      value: cdktf.stringToHclTerraform(struct!.action),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    label: {
      value: cdktf.stringToHclTerraform(struct!.label),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scan_scope: {
      value: cdktf.stringToHclTerraform(struct!.scanScope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    slug: {
      value: cdktf.stringToHclTerraform(struct!.slug),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigContentFilterBuiltinsOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): GuardrailPolicyAccountModerationConfigContentFilterBuiltins | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._action !== undefined) {
      hasAnyValues = true;
      internalValueResult.action = this._action;
    }
    if (this._label !== undefined) {
      hasAnyValues = true;
      internalValueResult.label = this._label;
    }
    if (this._scanScope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scanScope = this._scanScope;
    }
    if (this._slug !== undefined) {
      hasAnyValues = true;
      internalValueResult.slug = this._slug;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigContentFilterBuiltins | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._action = undefined;
      this._label = undefined;
      this._scanScope = undefined;
      this._slug = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._action = value.action;
      this._label = value.label;
      this._scanScope = value.scanScope;
      this._slug = value.slug;
    }
  }

  // action - computed: true, optional: true, required: false
  private _action?: string; 
  public get action() {
    return this.getStringAttribute('action');
  }
  public set action(value: string) {
    this._action = value;
  }
  public resetAction() {
    this._action = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actionInput() {
    return this._action;
  }

  // label - computed: true, optional: true, required: false
  private _label?: string; 
  public get label() {
    return this.getStringAttribute('label');
  }
  public set label(value: string) {
    this._label = value;
  }
  public resetLabel() {
    this._label = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get labelInput() {
    return this._label;
  }

  // scan_scope - computed: true, optional: true, required: false
  private _scanScope?: string; 
  public get scanScope() {
    return this.getStringAttribute('scan_scope');
  }
  public set scanScope(value: string) {
    this._scanScope = value;
  }
  public resetScanScope() {
    this._scanScope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scanScopeInput() {
    return this._scanScope;
  }

  // slug - computed: true, optional: true, required: false
  private _slug?: string; 
  public get slug() {
    return this.getStringAttribute('slug');
  }
  public set slug(value: string) {
    this._slug = value;
  }
  public resetSlug() {
    this._slug = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get slugInput() {
    return this._slug;
  }
}

export class GuardrailPolicyAccountModerationConfigContentFilterBuiltinsList extends cdktf.ComplexList {
  public internalValue? : GuardrailPolicyAccountModerationConfigContentFilterBuiltins[] | cdktf.IResolvable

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
  public get(index: number): GuardrailPolicyAccountModerationConfigContentFilterBuiltinsOutputReference {
    return new GuardrailPolicyAccountModerationConfigContentFilterBuiltinsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GuardrailPolicyAccountModerationConfigContentFilters {
  /**
  * Not Null; must be one of ["redact", "block", "flag"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#action GuardrailPolicyAccountModeration#action}
  */
  readonly action?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#label GuardrailPolicyAccountModeration#label}
  */
  readonly label?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#name GuardrailPolicyAccountModeration#name}
  */
  readonly name?: string;
  /**
  * Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#pattern GuardrailPolicyAccountModeration#pattern}
  */
  readonly pattern?: string;
}

export function guardrailPolicyAccountModerationConfigContentFiltersToTerraform(struct?: GuardrailPolicyAccountModerationConfigContentFilters | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    action: cdktf.stringToTerraform(struct!.action),
    label: cdktf.stringToTerraform(struct!.label),
    name: cdktf.stringToTerraform(struct!.name),
    pattern: cdktf.stringToTerraform(struct!.pattern),
  }
}


export function guardrailPolicyAccountModerationConfigContentFiltersToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigContentFilters | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    action: {
      value: cdktf.stringToHclTerraform(struct!.action),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    label: {
      value: cdktf.stringToHclTerraform(struct!.label),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktf.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    pattern: {
      value: cdktf.stringToHclTerraform(struct!.pattern),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigContentFiltersOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): GuardrailPolicyAccountModerationConfigContentFilters | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._action !== undefined) {
      hasAnyValues = true;
      internalValueResult.action = this._action;
    }
    if (this._label !== undefined) {
      hasAnyValues = true;
      internalValueResult.label = this._label;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._pattern !== undefined) {
      hasAnyValues = true;
      internalValueResult.pattern = this._pattern;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigContentFilters | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._action = undefined;
      this._label = undefined;
      this._name = undefined;
      this._pattern = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._action = value.action;
      this._label = value.label;
      this._name = value.name;
      this._pattern = value.pattern;
    }
  }

  // action - computed: true, optional: true, required: false
  private _action?: string; 
  public get action() {
    return this.getStringAttribute('action');
  }
  public set action(value: string) {
    this._action = value;
  }
  public resetAction() {
    this._action = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actionInput() {
    return this._action;
  }

  // label - computed: true, optional: true, required: false
  private _label?: string; 
  public get label() {
    return this.getStringAttribute('label');
  }
  public set label(value: string) {
    this._label = value;
  }
  public resetLabel() {
    this._label = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get labelInput() {
    return this._label;
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // pattern - computed: true, optional: true, required: false
  private _pattern?: string; 
  public get pattern() {
    return this.getStringAttribute('pattern');
  }
  public set pattern(value: string) {
    this._pattern = value;
  }
  public resetPattern() {
    this._pattern = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get patternInput() {
    return this._pattern;
  }
}

export class GuardrailPolicyAccountModerationConfigContentFiltersList extends cdktf.ComplexList {
  public internalValue? : GuardrailPolicyAccountModerationConfigContentFilters[] | cdktf.IResolvable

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
  public get(index: number): GuardrailPolicyAccountModerationConfigContentFiltersOutputReference {
    return new GuardrailPolicyAccountModerationConfigContentFiltersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GuardrailPolicyAccountModerationConfigA {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#armor GuardrailPolicyAccountModeration#armor}
  */
  readonly armor?: GuardrailPolicyAccountModerationConfigArmor;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#broadcast_model_armor_flagged_requests GuardrailPolicyAccountModeration#broadcast_model_armor_flagged_requests}
  */
  readonly broadcastModelArmorFlaggedRequests?: boolean | cdktf.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#content_filter_builtins GuardrailPolicyAccountModeration#content_filter_builtins}
  */
  readonly contentFilterBuiltins?: GuardrailPolicyAccountModerationConfigContentFilterBuiltins[] | cdktf.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#content_filters GuardrailPolicyAccountModeration#content_filters}
  */
  readonly contentFilters?: GuardrailPolicyAccountModerationConfigContentFilters[] | cdktf.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#enable_model_armor_injection_protection GuardrailPolicyAccountModeration#enable_model_armor_injection_protection}
  */
  readonly enableModelArmorInjectionProtection?: boolean | cdktf.IResolvable;
  /**
  * must be one of ["block", "flag"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#lakera_injection_protection_mode GuardrailPolicyAccountModeration#lakera_injection_protection_mode}
  */
  readonly lakeraInjectionProtectionMode?: string;
  /**
  * must be one of ["low", "medium", "high"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#model_armor_injection_confidence_level GuardrailPolicyAccountModeration#model_armor_injection_confidence_level}
  */
  readonly modelArmorInjectionConfidenceLevel?: string;
  /**
  * must be one of ["block", "flag"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#model_armor_injection_protection_mode GuardrailPolicyAccountModeration#model_armor_injection_protection_mode}
  */
  readonly modelArmorInjectionProtectionMode?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#platform_image_moderated_providers GuardrailPolicyAccountModeration#platform_image_moderated_providers}
  */
  readonly platformImageModeratedProviders?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#platform_moderated_providers GuardrailPolicyAccountModeration#platform_moderated_providers}
  */
  readonly platformModeratedProviders?: string[];
}

export function guardrailPolicyAccountModerationConfigAToTerraform(struct?: GuardrailPolicyAccountModerationConfigA | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    armor: guardrailPolicyAccountModerationConfigArmorToTerraform(struct!.armor),
    broadcast_model_armor_flagged_requests: cdktf.booleanToTerraform(struct!.broadcastModelArmorFlaggedRequests),
    content_filter_builtins: cdktf.listMapper(guardrailPolicyAccountModerationConfigContentFilterBuiltinsToTerraform, false)(struct!.contentFilterBuiltins),
    content_filters: cdktf.listMapper(guardrailPolicyAccountModerationConfigContentFiltersToTerraform, false)(struct!.contentFilters),
    enable_model_armor_injection_protection: cdktf.booleanToTerraform(struct!.enableModelArmorInjectionProtection),
    lakera_injection_protection_mode: cdktf.stringToTerraform(struct!.lakeraInjectionProtectionMode),
    model_armor_injection_confidence_level: cdktf.stringToTerraform(struct!.modelArmorInjectionConfidenceLevel),
    model_armor_injection_protection_mode: cdktf.stringToTerraform(struct!.modelArmorInjectionProtectionMode),
    platform_image_moderated_providers: cdktf.listMapper(cdktf.stringToTerraform, false)(struct!.platformImageModeratedProviders),
    platform_moderated_providers: cdktf.listMapper(cdktf.stringToTerraform, false)(struct!.platformModeratedProviders),
  }
}


export function guardrailPolicyAccountModerationConfigAToHclTerraform(struct?: GuardrailPolicyAccountModerationConfigA | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    armor: {
      value: guardrailPolicyAccountModerationConfigArmorToHclTerraform(struct!.armor),
      isBlock: true,
      type: "struct",
      storageClassType: "GuardrailPolicyAccountModerationConfigArmor",
    },
    broadcast_model_armor_flagged_requests: {
      value: cdktf.booleanToHclTerraform(struct!.broadcastModelArmorFlaggedRequests),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    content_filter_builtins: {
      value: cdktf.listMapperHcl(guardrailPolicyAccountModerationConfigContentFilterBuiltinsToHclTerraform, false)(struct!.contentFilterBuiltins),
      isBlock: true,
      type: "list",
      storageClassType: "GuardrailPolicyAccountModerationConfigContentFilterBuiltinsList",
    },
    content_filters: {
      value: cdktf.listMapperHcl(guardrailPolicyAccountModerationConfigContentFiltersToHclTerraform, false)(struct!.contentFilters),
      isBlock: true,
      type: "list",
      storageClassType: "GuardrailPolicyAccountModerationConfigContentFiltersList",
    },
    enable_model_armor_injection_protection: {
      value: cdktf.booleanToHclTerraform(struct!.enableModelArmorInjectionProtection),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    lakera_injection_protection_mode: {
      value: cdktf.stringToHclTerraform(struct!.lakeraInjectionProtectionMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    model_armor_injection_confidence_level: {
      value: cdktf.stringToHclTerraform(struct!.modelArmorInjectionConfidenceLevel),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    model_armor_injection_protection_mode: {
      value: cdktf.stringToHclTerraform(struct!.modelArmorInjectionProtectionMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    platform_image_moderated_providers: {
      value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(struct!.platformImageModeratedProviders),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    platform_moderated_providers: {
      value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(struct!.platformModeratedProviders),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GuardrailPolicyAccountModerationConfigAOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GuardrailPolicyAccountModerationConfigA | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._armor?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.armor = this._armor?.internalValue;
    }
    if (this._broadcastModelArmorFlaggedRequests !== undefined) {
      hasAnyValues = true;
      internalValueResult.broadcastModelArmorFlaggedRequests = this._broadcastModelArmorFlaggedRequests;
    }
    if (this._contentFilterBuiltins?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentFilterBuiltins = this._contentFilterBuiltins?.internalValue;
    }
    if (this._contentFilters?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentFilters = this._contentFilters?.internalValue;
    }
    if (this._enableModelArmorInjectionProtection !== undefined) {
      hasAnyValues = true;
      internalValueResult.enableModelArmorInjectionProtection = this._enableModelArmorInjectionProtection;
    }
    if (this._lakeraInjectionProtectionMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.lakeraInjectionProtectionMode = this._lakeraInjectionProtectionMode;
    }
    if (this._modelArmorInjectionConfidenceLevel !== undefined) {
      hasAnyValues = true;
      internalValueResult.modelArmorInjectionConfidenceLevel = this._modelArmorInjectionConfidenceLevel;
    }
    if (this._modelArmorInjectionProtectionMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.modelArmorInjectionProtectionMode = this._modelArmorInjectionProtectionMode;
    }
    if (this._platformImageModeratedProviders !== undefined) {
      hasAnyValues = true;
      internalValueResult.platformImageModeratedProviders = this._platformImageModeratedProviders;
    }
    if (this._platformModeratedProviders !== undefined) {
      hasAnyValues = true;
      internalValueResult.platformModeratedProviders = this._platformModeratedProviders;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GuardrailPolicyAccountModerationConfigA | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._armor.internalValue = undefined;
      this._broadcastModelArmorFlaggedRequests = undefined;
      this._contentFilterBuiltins.internalValue = undefined;
      this._contentFilters.internalValue = undefined;
      this._enableModelArmorInjectionProtection = undefined;
      this._lakeraInjectionProtectionMode = undefined;
      this._modelArmorInjectionConfidenceLevel = undefined;
      this._modelArmorInjectionProtectionMode = undefined;
      this._platformImageModeratedProviders = undefined;
      this._platformModeratedProviders = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._armor.internalValue = value.armor;
      this._broadcastModelArmorFlaggedRequests = value.broadcastModelArmorFlaggedRequests;
      this._contentFilterBuiltins.internalValue = value.contentFilterBuiltins;
      this._contentFilters.internalValue = value.contentFilters;
      this._enableModelArmorInjectionProtection = value.enableModelArmorInjectionProtection;
      this._lakeraInjectionProtectionMode = value.lakeraInjectionProtectionMode;
      this._modelArmorInjectionConfidenceLevel = value.modelArmorInjectionConfidenceLevel;
      this._modelArmorInjectionProtectionMode = value.modelArmorInjectionProtectionMode;
      this._platformImageModeratedProviders = value.platformImageModeratedProviders;
      this._platformModeratedProviders = value.platformModeratedProviders;
    }
  }

  // armor - computed: false, optional: true, required: false
  private _armor = new GuardrailPolicyAccountModerationConfigArmorOutputReference(this, "armor");
  public get armor() {
    return this._armor;
  }
  public putArmor(value: GuardrailPolicyAccountModerationConfigArmor) {
    this._armor.internalValue = value;
  }
  public resetArmor() {
    this._armor.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get armorInput() {
    return this._armor.internalValue;
  }

  // broadcast_model_armor_flagged_requests - computed: true, optional: true, required: false
  private _broadcastModelArmorFlaggedRequests?: boolean | cdktf.IResolvable; 
  public get broadcastModelArmorFlaggedRequests() {
    return this.getBooleanAttribute('broadcast_model_armor_flagged_requests');
  }
  public set broadcastModelArmorFlaggedRequests(value: boolean | cdktf.IResolvable) {
    this._broadcastModelArmorFlaggedRequests = value;
  }
  public resetBroadcastModelArmorFlaggedRequests() {
    this._broadcastModelArmorFlaggedRequests = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get broadcastModelArmorFlaggedRequestsInput() {
    return this._broadcastModelArmorFlaggedRequests;
  }

  // content_filter_builtins - computed: true, optional: true, required: false
  private _contentFilterBuiltins = new GuardrailPolicyAccountModerationConfigContentFilterBuiltinsList(this, "content_filter_builtins", false);
  public get contentFilterBuiltins() {
    return this._contentFilterBuiltins;
  }
  public putContentFilterBuiltins(value: GuardrailPolicyAccountModerationConfigContentFilterBuiltins[] | cdktf.IResolvable) {
    this._contentFilterBuiltins.internalValue = value;
  }
  public resetContentFilterBuiltins() {
    this._contentFilterBuiltins.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentFilterBuiltinsInput() {
    return this._contentFilterBuiltins.internalValue;
  }

  // content_filters - computed: true, optional: true, required: false
  private _contentFilters = new GuardrailPolicyAccountModerationConfigContentFiltersList(this, "content_filters", false);
  public get contentFilters() {
    return this._contentFilters;
  }
  public putContentFilters(value: GuardrailPolicyAccountModerationConfigContentFilters[] | cdktf.IResolvable) {
    this._contentFilters.internalValue = value;
  }
  public resetContentFilters() {
    this._contentFilters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentFiltersInput() {
    return this._contentFilters.internalValue;
  }

  // enable_model_armor_injection_protection - computed: true, optional: true, required: false
  private _enableModelArmorInjectionProtection?: boolean | cdktf.IResolvable; 
  public get enableModelArmorInjectionProtection() {
    return this.getBooleanAttribute('enable_model_armor_injection_protection');
  }
  public set enableModelArmorInjectionProtection(value: boolean | cdktf.IResolvable) {
    this._enableModelArmorInjectionProtection = value;
  }
  public resetEnableModelArmorInjectionProtection() {
    this._enableModelArmorInjectionProtection = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enableModelArmorInjectionProtectionInput() {
    return this._enableModelArmorInjectionProtection;
  }

  // lakera_injection_protection_mode - computed: true, optional: true, required: false
  private _lakeraInjectionProtectionMode?: string; 
  public get lakeraInjectionProtectionMode() {
    return this.getStringAttribute('lakera_injection_protection_mode');
  }
  public set lakeraInjectionProtectionMode(value: string) {
    this._lakeraInjectionProtectionMode = value;
  }
  public resetLakeraInjectionProtectionMode() {
    this._lakeraInjectionProtectionMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get lakeraInjectionProtectionModeInput() {
    return this._lakeraInjectionProtectionMode;
  }

  // model_armor_injection_confidence_level - computed: true, optional: true, required: false
  private _modelArmorInjectionConfidenceLevel?: string; 
  public get modelArmorInjectionConfidenceLevel() {
    return this.getStringAttribute('model_armor_injection_confidence_level');
  }
  public set modelArmorInjectionConfidenceLevel(value: string) {
    this._modelArmorInjectionConfidenceLevel = value;
  }
  public resetModelArmorInjectionConfidenceLevel() {
    this._modelArmorInjectionConfidenceLevel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelArmorInjectionConfidenceLevelInput() {
    return this._modelArmorInjectionConfidenceLevel;
  }

  // model_armor_injection_protection_mode - computed: true, optional: true, required: false
  private _modelArmorInjectionProtectionMode?: string; 
  public get modelArmorInjectionProtectionMode() {
    return this.getStringAttribute('model_armor_injection_protection_mode');
  }
  public set modelArmorInjectionProtectionMode(value: string) {
    this._modelArmorInjectionProtectionMode = value;
  }
  public resetModelArmorInjectionProtectionMode() {
    this._modelArmorInjectionProtectionMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelArmorInjectionProtectionModeInput() {
    return this._modelArmorInjectionProtectionMode;
  }

  // platform_image_moderated_providers - computed: true, optional: true, required: false
  private _platformImageModeratedProviders?: string[]; 
  public get platformImageModeratedProviders() {
    return this.getListAttribute('platform_image_moderated_providers');
  }
  public set platformImageModeratedProviders(value: string[]) {
    this._platformImageModeratedProviders = value;
  }
  public resetPlatformImageModeratedProviders() {
    this._platformImageModeratedProviders = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get platformImageModeratedProvidersInput() {
    return this._platformImageModeratedProviders;
  }

  // platform_moderated_providers - computed: true, optional: true, required: false
  private _platformModeratedProviders?: string[]; 
  public get platformModeratedProviders() {
    return this.getListAttribute('platform_moderated_providers');
  }
  public set platformModeratedProviders(value: string[]) {
    this._platformModeratedProviders = value;
  }
  public resetPlatformModeratedProviders() {
    this._platformModeratedProviders = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get platformModeratedProvidersInput() {
    return this._platformModeratedProviders;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation openrouter_guardrail_policy_account_moderation}
*/
export class GuardrailPolicyAccountModeration extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_guardrail_policy_account_moderation";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a GuardrailPolicyAccountModeration resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the GuardrailPolicyAccountModeration to import
  * @param importFromId The id of the existing GuardrailPolicyAccountModeration that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the GuardrailPolicyAccountModeration to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_guardrail_policy_account_moderation", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_account_moderation openrouter_guardrail_policy_account_moderation} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options GuardrailPolicyAccountModerationConfig
  */
  public constructor(scope: Construct, id: string, config: GuardrailPolicyAccountModerationConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_guardrail_policy_account_moderation',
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
  private _config = new GuardrailPolicyAccountModerationConfigAOutputReference(this, "config");
  public get config() {
    return this._config;
  }
  public putConfig(value: GuardrailPolicyAccountModerationConfigA) {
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
      config: guardrailPolicyAccountModerationConfigAToTerraform(this._config.internalValue),
      is_default: cdktf.booleanToTerraform(this._isDefault),
      name: cdktf.stringToTerraform(this._name),
      opted_out_workspace_ids: cdktf.listMapper(cdktf.stringToTerraform, false)(this._optedOutWorkspaceIds),
      workspace_ids: cdktf.listMapper(cdktf.stringToTerraform, false)(this._workspaceIds),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      config: {
        value: guardrailPolicyAccountModerationConfigAToHclTerraform(this._config.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "GuardrailPolicyAccountModerationConfigA",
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
