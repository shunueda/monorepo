// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface OrganizationSettingsConfig extends cdktf.TerraformMetaArguments {
  /**
  * Rules for the tags on every API key in the organization. Each workspace's own rules apply on top. Present only when the management key can view organization settings. Replaced as a whole: send every field. A policy that some workspace could not meet returns 400.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings#api_key_tag_policy OrganizationSettings#api_key_tag_policy}
  */
  readonly apiKeyTagPolicy?: OrganizationSettingsApiKeyTagPolicy;
  /**
  * When true, the signed-in dashboard lists only the models the organization can use. `GET /api/v1/models` called with an API key always returns only the models that key can use, whatever this setting says; anonymous requests receive the public catalog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings#is_filtered_model_catalog_enabled OrganizationSettings#is_filtered_model_catalog_enabled}
  */
  readonly isFilteredModelCatalogEnabled?: boolean | cdktf.IResolvable;
}
export interface OrganizationSettingsApiKeyTagPolicy {
  /**
  * When true, members may tag API keys only with tag keys that already exist: those defined in `/api/v1/api-key-tags` and those already set on one of the organization's API keys. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings#is_admin_defined_keys_only OrganizationSettings#is_admin_defined_keys_only}
  */
  readonly isAdminDefinedKeysOnly?: boolean | cdktf.IResolvable;
  /**
  * When true, every new API key must carry at least one tag, plus each key in `required_tag_keys`. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings#is_tags_required_on_new_keys OrganizationSettings#is_tags_required_on_new_keys}
  */
  readonly isTagsRequiredOnNewKeys?: boolean | cdktf.IResolvable;
  /**
  * Tag keys every new API key must carry with a non-empty value, lowercased; a tag with the key but no value does not count. Applies only while `is_tags_required_on_new_keys` is true. At most 5, including the organization's own required keys. Not Null
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings#required_tag_keys OrganizationSettings#required_tag_keys}
  */
  readonly requiredTagKeys?: string[];
}

export function organizationSettingsApiKeyTagPolicyToTerraform(struct?: OrganizationSettingsApiKeyTagPolicy | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    is_admin_defined_keys_only: cdktf.booleanToTerraform(struct!.isAdminDefinedKeysOnly),
    is_tags_required_on_new_keys: cdktf.booleanToTerraform(struct!.isTagsRequiredOnNewKeys),
    required_tag_keys: cdktf.listMapper(cdktf.stringToTerraform, false)(struct!.requiredTagKeys),
  }
}


export function organizationSettingsApiKeyTagPolicyToHclTerraform(struct?: OrganizationSettingsApiKeyTagPolicy | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    is_admin_defined_keys_only: {
      value: cdktf.booleanToHclTerraform(struct!.isAdminDefinedKeysOnly),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    is_tags_required_on_new_keys: {
      value: cdktf.booleanToHclTerraform(struct!.isTagsRequiredOnNewKeys),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    required_tag_keys: {
      value: cdktf.listMapperHcl(cdktf.stringToHclTerraform, false)(struct!.requiredTagKeys),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class OrganizationSettingsApiKeyTagPolicyOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): OrganizationSettingsApiKeyTagPolicy | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._isAdminDefinedKeysOnly !== undefined) {
      hasAnyValues = true;
      internalValueResult.isAdminDefinedKeysOnly = this._isAdminDefinedKeysOnly;
    }
    if (this._isTagsRequiredOnNewKeys !== undefined) {
      hasAnyValues = true;
      internalValueResult.isTagsRequiredOnNewKeys = this._isTagsRequiredOnNewKeys;
    }
    if (this._requiredTagKeys !== undefined) {
      hasAnyValues = true;
      internalValueResult.requiredTagKeys = this._requiredTagKeys;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: OrganizationSettingsApiKeyTagPolicy | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._isAdminDefinedKeysOnly = undefined;
      this._isTagsRequiredOnNewKeys = undefined;
      this._requiredTagKeys = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._isAdminDefinedKeysOnly = value.isAdminDefinedKeysOnly;
      this._isTagsRequiredOnNewKeys = value.isTagsRequiredOnNewKeys;
      this._requiredTagKeys = value.requiredTagKeys;
    }
  }

  // is_admin_defined_keys_only - computed: true, optional: true, required: false
  private _isAdminDefinedKeysOnly?: boolean | cdktf.IResolvable; 
  public get isAdminDefinedKeysOnly() {
    return this.getBooleanAttribute('is_admin_defined_keys_only');
  }
  public set isAdminDefinedKeysOnly(value: boolean | cdktf.IResolvable) {
    this._isAdminDefinedKeysOnly = value;
  }
  public resetIsAdminDefinedKeysOnly() {
    this._isAdminDefinedKeysOnly = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isAdminDefinedKeysOnlyInput() {
    return this._isAdminDefinedKeysOnly;
  }

  // is_tags_required_on_new_keys - computed: true, optional: true, required: false
  private _isTagsRequiredOnNewKeys?: boolean | cdktf.IResolvable; 
  public get isTagsRequiredOnNewKeys() {
    return this.getBooleanAttribute('is_tags_required_on_new_keys');
  }
  public set isTagsRequiredOnNewKeys(value: boolean | cdktf.IResolvable) {
    this._isTagsRequiredOnNewKeys = value;
  }
  public resetIsTagsRequiredOnNewKeys() {
    this._isTagsRequiredOnNewKeys = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isTagsRequiredOnNewKeysInput() {
    return this._isTagsRequiredOnNewKeys;
  }

  // required_tag_keys - computed: true, optional: true, required: false
  private _requiredTagKeys?: string[]; 
  public get requiredTagKeys() {
    return this.getListAttribute('required_tag_keys');
  }
  public set requiredTagKeys(value: string[]) {
    this._requiredTagKeys = value;
  }
  public resetRequiredTagKeys() {
    this._requiredTagKeys = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requiredTagKeysInput() {
    return this._requiredTagKeys;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings openrouter_organization_settings}
*/
export class OrganizationSettings extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_organization_settings";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a OrganizationSettings resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the OrganizationSettings to import
  * @param importFromId The id of the existing OrganizationSettings that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the OrganizationSettings to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_organization_settings", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/organization_settings openrouter_organization_settings} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options OrganizationSettingsConfig = {}
  */
  public constructor(scope: Construct, id: string, config: OrganizationSettingsConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'openrouter_organization_settings',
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
    this._apiKeyTagPolicy.internalValue = config.apiKeyTagPolicy;
    this._isFilteredModelCatalogEnabled = config.isFilteredModelCatalogEnabled;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // api_key_tag_policy - computed: true, optional: true, required: false
  private _apiKeyTagPolicy = new OrganizationSettingsApiKeyTagPolicyOutputReference(this, "api_key_tag_policy");
  public get apiKeyTagPolicy() {
    return this._apiKeyTagPolicy;
  }
  public putApiKeyTagPolicy(value: OrganizationSettingsApiKeyTagPolicy) {
    this._apiKeyTagPolicy.internalValue = value;
  }
  public resetApiKeyTagPolicy() {
    this._apiKeyTagPolicy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeyTagPolicyInput() {
    return this._apiKeyTagPolicy.internalValue;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // is_filtered_model_catalog_enabled - computed: true, optional: true, required: false
  private _isFilteredModelCatalogEnabled?: boolean | cdktf.IResolvable; 
  public get isFilteredModelCatalogEnabled() {
    return this.getBooleanAttribute('is_filtered_model_catalog_enabled');
  }
  public set isFilteredModelCatalogEnabled(value: boolean | cdktf.IResolvable) {
    this._isFilteredModelCatalogEnabled = value;
  }
  public resetIsFilteredModelCatalogEnabled() {
    this._isFilteredModelCatalogEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isFilteredModelCatalogEnabledInput() {
    return this._isFilteredModelCatalogEnabled;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      api_key_tag_policy: organizationSettingsApiKeyTagPolicyToTerraform(this._apiKeyTagPolicy.internalValue),
      is_filtered_model_catalog_enabled: cdktf.booleanToTerraform(this._isFilteredModelCatalogEnabled),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      api_key_tag_policy: {
        value: organizationSettingsApiKeyTagPolicyToHclTerraform(this._apiKeyTagPolicy.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "OrganizationSettingsApiKeyTagPolicy",
      },
      is_filtered_model_catalog_enabled: {
        value: cdktf.booleanToHclTerraform(this._isFilteredModelCatalogEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
